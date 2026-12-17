"""Sends your items through the Build Inspector server, so you need no extension of your own.

The server's code is in server/. Pressing Connect with Twitch in the sidebar opens Twitch's login
page in your browser. Afterwards this PC has a token that can do one thing: send items to your
own channel.
"""
import base64
import hashlib
import json
import secrets
import time
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from pathlib import Path

from . import twitch

ADDRESS_FILE = Path(__file__).resolve().parents[1] / "server-address.txt"
REPEAT_EVERY = 60.0  # seconds. The server tells viewers to keep the items for 190 seconds
SECONDS_BETWEEN_LOGINS = 3.0


def server_address():
    """The address that setup.py wrote, or "" when there is no server."""
    try:
        address = ADDRESS_FILE.read_text(encoding="utf-8").strip().rstrip("/")
    except OSError:
        return ""
    safe = address.startswith(("https://", "http://127.0.0.1:"))  # the second is for the tests
    return address if safe else ""


# The token ------------------------------------------------------------------------------


def token_file():
    return twitch.settings_file().with_name("server.json")


def load_token(address):
    """The token for this server, or None. Another server never gets to see it."""
    try:
        saved = json.loads(token_file().read_text(encoding="utf-8"))
        return saved["token"] if saved["address"] == address else None
    except (OSError, ValueError, KeyError):
        return None


def save_token(address, token):
    file = token_file()
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(json.dumps({"address": address, "token": token}, indent=2), encoding="utf-8")


# Talking to the server ------------------------------------------------------------------


def post(address, path, data, token=None):
    headers = {"Content-Type": "application/json", "User-Agent": "BuildInspector/1"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    request = urllib.request.Request(address + path, json.dumps(data).encode("utf-8"), headers, method="POST")
    try:
        with urllib.request.urlopen(request, timeout=15) as reply:
            return json.loads(reply.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        try:
            reason = json.loads(error.read().decode("utf-8"))["error"]
        except (ValueError, KeyError, TypeError):
            reason = f"The server answered {error.code}."
        raise twitch.TwitchError(reason) from None
    except (urllib.error.URLError, OSError, ValueError) as error:
        raise twitch.TwitchError("The server cannot be reached. Check your internet connection.") from error


class ServerConnection:
    """What TwitchSender needs: a way to send, and how often to repeat."""

    repeat_every = REPEAT_EVERY

    def __init__(self, address, token):
        self.address = address
        self.token = token

    def __eq__(self, other):
        return isinstance(other, ServerConnection) and (self.address, self.token) == (other.address, other.token)

    def send(self, message):
        post(self.address, "/build", json.loads(message), self.token)


def find_connection():
    """The server if this PC is connected to it, or else your own extension, or None."""
    address = server_address()
    token = load_token(address) if address else None
    if token:
        return ServerConnection(address, token)
    settings = twitch.load_settings()
    return twitch.OwnExtension(settings) if settings else None


# Connect with Twitch --------------------------------------------------------------------


class Login:
    """One login at a time. server/src/login.js describes all the steps."""

    def __init__(self, port):
        self.port = port
        self.word = None  # proves to the server that the ticket is ours
        self.opened_at = -SECONDS_BETWEEN_LOGINS

    def start(self):
        """Open Twitch's login page in the normal browser."""
        address = server_address()
        if not address or time.monotonic() - self.opened_at < SECONDS_BETWEEN_LOGINS:
            return
        self.opened_at = time.monotonic()
        self.word = secrets.token_urlsafe(32)
        digest = hashlib.sha256(self.word.encode("ascii")).digest()
        challenge = base64.urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")
        question = urllib.parse.urlencode({"challenge": challenge, "port": self.port})
        webbrowser.open(f"{address}/connect?{question}")

    def finish(self, ticket):
        """Twitch sent the browser back to us. Returns the name of the channel."""
        if not self.word:
            raise twitch.TwitchError("Press Connect with Twitch in the OBS sidebar first.")
        address = server_address()
        answer = post(address, "/token", {"ticket": ticket, "word": self.word})
        self.word = None
        save_token(address, answer["token"])
        return answer["name"]
