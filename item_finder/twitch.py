"""Sends your current items to the viewers' Twitch extension.

There are two ways, and find_connection() in online.py chooses one: through the server
(ServerConnection), or straight to Twitch with the Key of your own extension (OwnExtension).

Twitch passes each message on to everyone who is watching ("Extension PubSub"). A message
may be 5 KB, and one per second is allowed. Viewers who join later never saw the earlier
messages, so the current items are also repeated every few seconds.
"""
import base64
import hashlib
import hmac
import json
import os
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path

from .build import load_ids, make_build

ADDRESS = "https://api.twitch.tv/helix/extensions/pubsub"
SHORTEST_GAP = 1.1  # seconds between messages
REPEAT_EVERY = 8.0  # the extension hides the items when it hears nothing for 25 seconds
REPEATS_WHEN_EMPTY = 3  # then stay quiet until there are items again
WAIT_AFTER_ERROR = 30.0
IDS = load_ids()


class TwitchError(Exception):
    """The message says what went wrong, in words for the user."""


# Settings ------------------------------------------------------------------------


def settings_file():
    """Outside the project folder, because it holds a secret and the project may be shared."""
    home = os.environ.get("LOCALAPPDATA") or Path.home() / ".local" / "share"
    return Path(home) / "DeadlockItemFinder" / "twitch.json"


def load_settings():
    """client_id, secret and channel_id, or None when Twitch is not set up."""
    try:
        return json.loads(settings_file().read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def save_settings(client_id, secret, channel_id):
    file = settings_file()
    file.parent.mkdir(parents=True, exist_ok=True)
    settings = {"client_id": client_id, "secret": secret, "channel_id": channel_id}
    file.write_text(json.dumps(settings, indent=2), encoding="utf-8")


# Messages ------------------------------------------------------------------------


def make_message(items, mode="scan"):
    """What the extension receives. "scan" is shown when the viewer's delayed picture gets there,
    and "clear" hides everything at once."""
    build = make_build(items, IDS)
    message = {"protocol": "build/1", **build, "mode": mode, "when": round(time.time() * 1000)}
    return json.dumps(message, separators=(",", ":"))


def make_token(settings):
    """A signed pass (JWT) that proves the message comes from the owner of the extension."""

    def encode(data):
        return base64.urlsafe_b64encode(data).rstrip(b"=")

    claims = {
        "exp": int(time.time()) + 180,
        "user_id": settings["channel_id"],
        "channel_id": settings["channel_id"],
        "role": "external",
        "pubsub_perms": {"send": ["broadcast"]},
    }
    parts = [json.dumps(part, separators=(",", ":")).encode() for part in ({"alg": "HS256", "typ": "JWT"}, claims)]
    content = b".".join(encode(part) for part in parts)
    signature = hmac.new(base64.b64decode(settings["secret"]), content, hashlib.sha256).digest()
    return (content + b"." + encode(signature)).decode("ascii")


def send(settings, message):
    """Send one message to everyone watching the channel."""
    body = {"target": ["broadcast"], "broadcaster_id": settings["channel_id"], "message": message}
    request = urllib.request.Request(
        ADDRESS,
        data=json.dumps(body).encode("utf-8"),
        method="POST",
        headers={
            "Authorization": "Bearer " + make_token(settings),
            "Client-Id": settings["client_id"],
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=10):
            return
    except urllib.error.HTTPError as error:
        try:
            reason = json.loads(error.read().decode("utf-8")).get("message", "")
        except ValueError:
            reason = ""
        if error.code in (401, 403):
            raise TwitchError(
                f"Twitch did not accept the extension's details ({reason or error.code}). "
                "Use twitch_setup.py to correct them."
            ) from None
        if error.code == 429:
            raise TwitchError("Twitch asked us to slow down. Trying again shortly.") from None
        raise TwitchError(f"Twitch refused the message: {reason or error.code}") from None
    except (urllib.error.URLError, OSError) as error:
        raise TwitchError("Twitch cannot be reached. Check your internet connection.") from error


class OwnExtension:
    """Straight to Twitch, for somebody who used twitch_setup.py."""

    repeat_every = REPEAT_EVERY

    def __init__(self, settings):
        self.settings = settings

    def __eq__(self, other):
        return isinstance(other, OwnExtension) and self.settings == other.settings

    def send(self, message):
        send(self.settings, message)


class TwitchSender:
    """Sends from its own thread, so a slow connection never delays reading the items."""

    def __init__(self, find_connection):
        self.status = "Not connected"
        self.find_connection = find_connection
        self.connection = None
        self.items = []
        self.lock = threading.Lock()
        self.stopping = threading.Event()
        self.thread = threading.Thread(target=self.run, daemon=True)
        self.thread.start()

    def set_status(self, text):
        """The sidebar shows `status`. The script's settings show the last printed line."""
        if text != self.status:
            self.status = text
            print(f"Twitch: {text}")

    def update(self, items):
        """Call this after every look. Only changes are sent straight away."""
        with self.lock:
            self.items = list(items)

    @staticmethod
    def places(items):
        return [(item["name"], item["slot"]) for item in items]

    def run(self):
        sent, send_after, repeat_at, repeats = None, 0.0, 0.0, 0
        while not self.stopping.wait(0.2):
            connection = self.find_connection()
            if connection != self.connection:  # somebody connected, so start again
                self.connection, sent, send_after = connection, None, 0.0
            if not connection:
                self.set_status("Not connected")
                continue
            with self.lock:
                items = self.items
            now = time.monotonic()
            changed = self.places(items) != sent
            if changed:
                repeats = 0
            quiet = not items and repeats >= REPEATS_WHEN_EMPTY
            if now < send_after or (not changed and (quiet or now < repeat_at)):
                continue
            try:
                connection.send(make_message(items))
                sent, repeats = self.places(items), repeats + 1
                send_after = time.monotonic() + SHORTEST_GAP
                repeat_at = time.monotonic() + connection.repeat_every
                self.set_status("Sending" if items else "Connected")
            except (TwitchError, ValueError, KeyError) as error:
                send_after = time.monotonic() + WAIT_AFTER_ERROR
                self.set_status(str(error))

    def close(self):
        """Tell viewers to hide the items, then stop."""
        self.stopping.set()
        self.thread.join(timeout=12)
        if self.status == "Sending":
            time.sleep(SHORTEST_GAP)
            try:
                self.connection.send(make_message([], "clear"))
            except (TwitchError, ValueError, KeyError):
                pass
