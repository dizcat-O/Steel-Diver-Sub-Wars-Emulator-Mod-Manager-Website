#!/usr/bin/env python3
"""List the open Steel Diver: Sub Wars lobbies on Pretendo, once.

Signs in with the Pretendo account stored in an Azahar user folder. The account
password and the console certificate are read from disk, sent only to Pretendo's
own servers, and never printed or written anywhere.

Players are anonymous. Only those listed in crew.json (they asked to appear) are
named, and only their whereabouts are asked of the server. No player ID or friend
code is ever written to the output.

Unofficial client. Pretendo's rules forbid scripts that harm the network: one
sign-in per run, never in a tight loop.

--ci is for the scheduled GitHub job: the account comes from the SDSW_ACCOUNT
secret, and since those logs are public only counts and error names are printed.
Exit code 3 means the account was refused: stop running it.
"""
import argparse
import asyncio
import base64
import datetime
import glob
import hashlib
import json
import logging
import os
import re
import secrets
import struct
import sys
import urllib.error
import urllib.parse
import urllib.request

# Values of Pretendo's server for this game (PretendoNetwork/steel-diver-sub-wars).
ACCESS_KEY = "fb9537fe"
NEX_VERSION = 30700
# Constant found in the game's code. NASC answers 152 if it is wrong.
GAME_SERVER_ID = 0x000D7C00
TITLE_ID = 0x00040000000D7E00
NASC_URL = "https://nasc.pretendo.cc/ac"

HERE = os.path.dirname(os.path.abspath(__file__))
DESKTOP = os.path.dirname(os.path.dirname(HERE))
# A second account, not the one used to play, so a running game is not disturbed.
DEFAULT_USER_DIR = os.path.join(DESKTOP, "SteelDiver_Artic_Work", "emulator", "user")
# [{"name": "...", "friend_code": "1234-5678-9012"}], one entry per player who agreed.
CREW_FILE = os.path.join(HERE, "crew.json")

NASC_ERRORS = {
    "101": "serveur du jeu en maintenance",
    "102": "compte ou console refuse (banni ou inconnu)",
    "109": "requete mal formee",
    "110": "pas de serveur pour ce jeu",
    "121": "certificat console refuse",
    "122": "jeton du compte refuse (ne pas relancer en boucle)",
    "125": "ID de jeu refuse",
    "150": "numero de serie different de celui enregistre",
    "152": "ID serveur du jeu faux (GAME_SERVER_ID)",
    "153": "compte Pretendo a reparer",
}


QUIET = False  # --ci: the logs are public
# NASC codes that mean the account or console itself is refused: retrying is harmful.
REFUSED_CODES = ("102", "121", "122", "150", "153")


def say(text=""):
    """Print, and keep a copy in last_run.txt. Never given account data."""
    if QUIET:
        return
    print(text)
    with open(os.path.join(HERE, "last_run.txt"), "a", encoding="utf-8") as log:
        log.write(text + "\n")


class Stop(Exception):
    """A readable failure. The message never holds account data."""


class Refused(Stop):
    """Pretendo refused the account or console."""


def read(path):
    try:
        with open(path, "rb") as f:
            return f.read()
    except OSError:
        raise Stop("fichier illisible : %s" % path)


def utf16(data, offset, units):
    return data[offset:offset + units * 2].decode("utf-16-le", "replace").split("\0")[0]


def load_account(user_dir):
    """Read the active account of the friends save (layout: 3dbrew, FRD Savegame)."""
    saves = glob.glob(os.path.join(glob.escape(user_dir), "nand", "data", "*", "sysdata",
                                   "00010032", "00000000"))
    if len(saves) != 1:
        raise Stop("sauvegarde amis introuvable ou en double dans %s" % user_dir)
    active = read(os.path.join(saves[0], "config"))[0x10]
    account = read(os.path.join(saves[0], str(active), "account"))
    mydata = read(os.path.join(saves[0], str(active), "mydata"))
    if account[:4] != b"FPAC" or mydata[:4] != b"FPMD":
        raise Stop("sauvegarde amis dans un format inconnu")

    letters = "LCSDITUJ"
    if account[0x55] >= len(letters):
        raise Stop("type de serveur inconnu dans la sauvegarde")

    acc = {
        "pid": struct.unpack_from("<I", account, 0x14)[0],
        "password": utf16(account, 0x20, 16),
        "hmac": utf16(account, 0x42, 8),
        "environment": "%s%d" % (letters[account[0x55]], account[0x56]),
        "region": mydata[0x58],
        "language": mydata[0x5B],
        "mac": utf16(mydata, 0x68, 12),
        "serial": utf16(mydata, 0x82, 15),
        "cert": read(os.path.join(user_dir, "nand", "rw", "sys", "LocalFriendCodeSeed_B")),
    }
    return check_account(acc)


def account_from_secret(blob):
    """(account, crew) from the SDSW_ACCOUNT secret made by make_secret.py."""
    try:
        data = json.loads(base64.b64decode(blob))
        acc = data["account"]
        acc["cert"] = base64.b64decode(acc["cert"])
        entries = data.get("crew", [])
    except (ValueError, KeyError, TypeError):
        raise Stop("the SDSW_ACCOUNT secret is damaged, make it again")
    return check_account(acc), parse_crew(entries)


def check_account(acc):
    # Checked before anything is sent: the server records wrong account tokens.
    if acc["pid"] == 0:
        raise Stop("ce compte n'est pas enregistre sur Pretendo")
    if len(acc["password"]) != 16 or len(acc["hmac"]) != 8:
        raise Stop("mot de passe ou jeton du compte incomplet dans la sauvegarde")
    if len(acc["mac"]) != 12 or not acc["serial"]:
        raise Stop("adresse MAC ou numero de serie absent de la sauvegarde")
    if len(acc["cert"]) != 0x110:
        raise Stop("LocalFriendCodeSeed_B n'a pas la bonne taille")
    return acc


def friend_code_to_pid(code):
    """A friend code is a checksum byte above the 32-bit account ID."""
    digits = str(code).replace("-", "").replace(" ", "")
    if len(digits) != 12 or not digits.isdigit():
        return None
    value = int(digits)
    pid, check = value & 0xFFFFFFFF, value >> 32
    if hashlib.sha1(struct.pack("<I", pid)).digest()[0] >> 1 != check:
        return None
    return pid


def load_crew(path=None):
    """Return {account ID: name} for the players who asked to be shown."""
    path = path or CREW_FILE
    if not os.path.exists(path):
        return {}
    try:
        with open(path, encoding="utf-8") as f:
            return parse_crew(json.load(f))
    except (OSError, ValueError):
        raise Stop("crew.json illisible")


def parse_crew(listed):
    try:
        entries = [(str(e["name"]).strip()[:20], e["friend_code"]) for e in listed]
    except (KeyError, TypeError):
        raise Stop("crew.json illisible")
    crew = {}
    for name, code in entries:
        pid = friend_code_to_pid(code)
        if not name or pid is None:
            raise Stop("pseudo ou code ami invalide dans crew.json : %r" % name)
        crew[pid] = name
    return crew


def b64e(data):
    if isinstance(data, str):
        data = data.encode()
    return base64.b64encode(data).decode().replace("+", ".").replace("/", "-").replace("=", "*")


def b64d(text):
    return base64.b64decode(text.replace(".", "+").replace("-", "/").replace("*", "="))


def build_request(acc):
    """The same LOGIN request the console's friends module sends."""
    fields = {
        "gameid": "%08X" % GAME_SERVER_ID,
        "sdkver": "000000",
        "titleid": "%016X" % TITLE_ID,
        "gamecd": "----",
        "gamever": "0000",
        "mediatype": "1",
        "makercd": "00",
        "unitcd": "2",
        "macadr": acc["mac"],
        "bssid": secrets.token_hex(6),
        "apinfo": "01:0000000000",
        "fcdcert": acc["cert"],
        "devname": "PC".encode("utf-16-le"),
        "servertype": acc["environment"],
        "fpdver": "000F",
        "devtime": datetime.datetime.now().strftime("%y%m%d%H%M%S"),
        "lang": "%02X" % acc["language"],
        "region": "%02X" % acc["region"],
        "csnum": acc["serial"],
        "uidhmac": acc["hmac"],
        "userid": str(acc["pid"]),
        "action": "LOGIN",
        "ingamesn": "",
    }
    body = "&".join("%s=%s" % (key, b64e(value)) for key, value in fields.items())
    return urllib.request.Request(
        NASC_URL,
        data=body.encode(),
        headers={
            "User-Agent": "CTR FPD/000F",
            "X-GameId": "%08X" % GAME_SERVER_ID,
            "Content-Type": "application/x-www-form-urlencoded",
        },
    )


def nasc_login(acc):
    """Return (host, port, token) for the game's authentication server."""
    try:
        with urllib.request.urlopen(build_request(acc), timeout=20) as response:
            reply = dict(urllib.parse.parse_qsl(response.read().decode()))
    except (urllib.error.URLError, OSError) as error:
        raise Stop("serveur de connexion Pretendo injoignable : %s" % getattr(error, "reason", error))

    code = reply.get("returncd", "null")
    if code != "null":
        code = b64d(code).decode()
    if code not in ("1", "001"):
        kind = Refused if code in REFUSED_CODES else Stop
        raise kind("connexion refusee par Pretendo, code %s (%s)" % (code, NASC_ERRORS.get(code, "inconnu")))
    host, port = b64d(reply["locator"]).decode().split(":")
    # The token is sent back to the game server exactly as received.
    return host, int(port), reply["token"]


async def browse(host, port, token, pid, password, crew_pids=()):
    """Sign in to the game server and ask for every open lobby."""
    from nintendo.nex import authentication, backend, common, matchmaking, settings

    # Pretendo tags lobbies with an older structure version than the fields it sends;
    # the library warns about the unread tail. Everything used here comes before it.
    logging.getLogger("nintendo").setLevel(logging.ERROR)

    config = settings.load("3ds")
    config.configure(ACCESS_KEY, NEX_VERSION)
    config["nex.struct_header"] = 1

    async with backend.connect(config, host, port) as auth:
        # Pretendo refuses the password-only login: the NASC token goes with it,
        # as the game itself does (LoginEx).
        info = authentication.AuthenticationInfo()
        info.token = token
        async with auth.login(str(pid), password, info) as client:
            say("   connecte au serveur du jeu")
            extension = matchmaking.MatchmakeExtensionClient(client)
            try:
                sessions = await extension.browse_matchmake_session(
                    search_criteria(matchmaking), common.ResultRange(0, 100))
            except common.RMCError as error:
                if error.name() != "Core::InvalidArgument":
                    raise
                # A server on NEX 3.8 or later reads one more field.
                say("   nouvel essai avec le format NEX 3.8")
                sessions = await extension.browse_matchmake_session(
                    search_criteria(matchmaking, refer_gid=True), common.ResultRange(0, 100))
            playing = []
            if crew_pids:
                try:  # the room list matters more than the crew
                    playing = await extension.get_simple_playing_session(list(crew_pids), False)
                except common.RMCError as error:
                    say("   recherche des inscrits refusee : %s" % error.name())
                    playing = None
            return sessions, playing


def search_criteria(matchmaking, refer_gid=False):
    """"Every open lobby", laid out as Pretendo's server reads it for this NEX version."""

    class Criteria(matchmaking.MatchmakeSessionSearchCriteria):
        def get_hierarchy(self):
            return [Criteria]  # one structure header, not one per Python class

        def save(self, stream, version):
            super().save(stream, version)
            # The library stops before these three; the server expects them.
            stream.add(self.param)
            stream.bool(self.exclude_user_password)
            stream.bool(self.exclude_system_password)
            if refer_gid:
                stream.u32(self.refer_gid)

    criteria = Criteria()
    criteria.attribs = ["", "", "", "", "", ""]  # any value, six attributes
    criteria.vacant_only = False                 # full lobbies count too
    criteria.exclude_locked = False
    criteria.exclude_non_host_pid = True
    criteria.selection_method = 0
    criteria.vacant_participants = 0
    return criteria


def lobby_text(session):
    """Readable text in the free-form fields of a lobby, to see if the game puts a name there."""
    found = []
    if session.description:
        found.append(session.description)
    data = bytes(session.application_data)
    for match in re.finditer(rb"(?:[\x20-\x7e\xa0-\xff]\x00){3,}", data):
        found.append(match.group().decode("utf-16-le"))
    for match in re.finditer(rb"[\x20-\x7e]{3,}", data):
        found.append(match.group().decode("ascii"))
    return found


def lobby_kind(attribs):
    """The game's menu names, from the two first match attributes (see mode_internet_menu)."""
    region = "Worldwide" if attribs[0] == 0 else "Regional"
    rules = "Matched Skills" if attribs[1] == 1 else "Random"
    return "%s %s" % (region, rules)


def summarize(sessions, playing, crew):
    """Keep only what is safe to publish: no account ID, friend code or lobby text."""
    crew_gathering = {p.pid: p.gid for p in playing if p.pid in crew}
    index = {session.id: i for i, session in enumerate(sessions)}
    lobbies = [
        {
            "id": session.id,  # lobby number, for the site's Join button
            "kind": lobby_kind(session.attribs),
            "players": session.num_participants,
            "max": session.max_participants,
            "mode": session.game_mode,
            "open": session.open_participation,
            "names": sorted(crew[pid] for pid, gid in crew_gathering.items() if gid == session.id),
        }
        for session in sessions
    ]
    members = [
        {
            "name": name,
            "in_lobby": pid in crew_gathering,
            # None also covers a lobby the list does not show (friends only).
            "lobby": index.get(crew_gathering.get(pid)),
        }
        for pid, name in crew.items()
    ]
    return {
        "checked_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "players": sum(lobby["players"] for lobby in lobbies),
        "lobbies": lobbies,
        "crew": sorted(members, key=lambda m: (not m["in_lobby"], m["name"].lower())),
    }


def write_json(path, data):
    temp = path + ".tmp"
    with open(temp, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=1)
    os.replace(temp, path)


def main():
    parser = argparse.ArgumentParser(description="Liste les lobbys Steel Diver sur Pretendo, une fois.")
    parser.add_argument("--user", default=DEFAULT_USER_DIR, help="dossier 'user' d'Azahar")
    parser.add_argument("--dry-run", action="store_true", help="lit la sauvegarde, n'envoie rien")
    parser.add_argument("--site", help="dossier du site : ecrit aussi data/lobby.json")
    parser.add_argument("--ci", action="store_true", help="tache GitHub : compte lu dans SDSW_ACCOUNT, logs muets")
    parser.add_argument("--out", help="avec --ci : fichier lobby.json a ecrire")
    args = parser.parse_args()

    if args.ci:
        global QUIET
        QUIET = True
        logging.disable(logging.CRITICAL)  # no library message in a public log
        if not args.out:
            parser.error("--ci needs --out")
    else:
        open(os.path.join(HERE, "last_run.txt"), "w").close()
    say("Lancement : %s" % datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
    try:
        if args.ci:
            acc, crew = account_from_secret(os.environ.get("SDSW_ACCOUNT", ""))
        else:
            acc, crew = load_account(args.user), load_crew()
        if args.dry_run:
            size = len(build_request(acc).data)
            say("Sauvegarde OK. Requete prete (%d octets, serveur %s). Rien envoye." % (size, acc["environment"]))
            return 0

        try:  # loaded before signing in, so a broken install sends nothing
            from nintendo.nex import backend, common, matchmaking, settings  # noqa: F401
        except (ImportError, SyntaxError) as error:
            raise Stop("librairie NEX absente ou incompatible (lancer run.cmd) : %s" % error)

        say("1/2 Connexion au serveur Pretendo...")
        host, port, token = nasc_login(acc)
        say("2/2 Demande de la liste des lobbys...")
        try:
            sessions, playing = asyncio.run(asyncio.wait_for(
                browse(host, port, token, acc["pid"], acc["password"], list(crew)), 30))
        except asyncio.TimeoutError:
            raise Stop("le serveur du jeu n'a pas repondu en 30 s (pare-feu UDP ?)")
        except Exception as error:
            while getattr(error, "exceptions", None):  # unwrap task-group errors
                error = error.exceptions[0]
            name = getattr(error, "name", None)
            name = name() if callable(name) else type(error).__name__
            kind = Refused if name.startswith("Authentication::") else Stop
            detail = "" if args.ci else " (%s)" % error
            raise kind("echec cote serveur du jeu : %s%s" % (name, detail))
    except Stop as stop:
        say("ERREUR : %s" % stop)
        if args.ci:
            print("failed: %s" % stop)
        return 3 if isinstance(stop, Refused) else 1

    if playing is None:  # the crew lookup failed: show no crew rather than a wrong one
        crew, playing = {}, []
    result = summarize(sessions, playing, crew)
    if args.ci:
        write_json(args.out, result)
        print("ok: %d rooms, %d players" % (len(result["lobbies"]), result["players"]))
        return 0
    say("\n%d lobby(s), %d joueur(s)" % (len(result["lobbies"]), result["players"]))
    for session, lobby in zip(sessions, result["lobbies"]):
        say("  mode %-6s %d/%d joueurs  %s  attributs %s  %s" % (
            lobby["mode"], lobby["players"], lobby["max"],
            "ouvert" if lobby["open"] else "ferme ", list(session.attribs), ", ".join(lobby["names"])))
        # Console and last_run.txt only: never written to the site.
        say("     donnees du lobby : %d octets, texte lisible : %s" % (
            len(session.application_data), ascii(lobby_text(session))))
    for member in result["crew"]:
        say("  %s : %s" % (member["name"], "dans un lobby" if member["in_lobby"] else "pas dans un lobby"))

    outputs = [os.path.join(HERE, "lobbies.json")]
    if args.site:
        outputs.append(os.path.join(args.site, "data", "lobby.json"))
    for out in outputs:
        write_json(out, result)
        say("Ecrit : %s" % out)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as error:
        if "--ci" not in sys.argv:
            raise
        print("failed: unexpected %s" % type(error).__name__)  # no traceback in a public log
        sys.exit(1)
