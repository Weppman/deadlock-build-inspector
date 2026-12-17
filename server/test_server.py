"""Checks the server on this PC, with a pretend Twitch. Nothing is uploaded.

    py -3 server/test_server.py

It needs Node.js. The first time takes a minute, because it downloads Cloudflare's tool.
"""
import base64
import hashlib
import hmac
import http.client
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from item_finder import online, twitch  # noqa: E402
from item_finder.server import BUTTON, StateServer  # noqa: E402

SERVER_PORT, PC_PORT = 8799, 8798
SERVER = f"http://127.0.0.1:{SERVER_PORT}"
KEY = base64.b64encode(b"a made-up key for this test only").decode()
IDS = list(twitch.IDS.values())
results = []


def check(title, passed, seen=""):
    print(f"{'ok  ' if passed else 'FAIL'} {title}{'' if passed else f'  {seen}'}")
    results.append(passed)


class PretendTwitch(BaseHTTPRequestHandler):
    """Logs in whoever has the code "code-ID", and checks and keeps every message."""

    live, saved, revoked = [], [], []
    answer = 204

    def body(self):
        return self.rfile.read(int(self.headers["Content-Length"] or 0)).decode()

    def reply(self, code, data=None):
        content = b"" if data is None else json.dumps(data).encode()
        self.send_response(code)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self):
        channel = self.headers["Authorization"].removeprefix("OAuth user-")
        self.reply(200, {"user_id": channel, "login": f"streamer{channel}"})

    def do_POST(self):
        text = self.body()
        if self.path.startswith("/oauth2/"):
            form = dict(urllib.parse.parse_qsl(text))
            if self.path.endswith("revoke"):
                self.revoked.append(form["token"])
                return self.reply(200, {})
            good = form.get("client_secret") == "login-secret" and form.get("code", "").startswith("code-")
            good = good and form["redirect_uri"] == f"{SERVER}/callback"
            return self.reply(200, {"access_token": "user-" + form["code"][5:]}) if good else self.reply(400, {})
        return self.keep(self.live, json.loads(text))

    def do_PUT(self):
        self.keep(self.saved, json.loads(self.body()))

    def keep(self, where, body):
        content, signature = self.headers["Authorization"].removeprefix("Bearer ").rsplit(".", 1)
        expected = hmac.new(base64.b64decode(KEY), content.encode(), hashlib.sha256).digest()
        claims = json.loads(base64.urlsafe_b64decode(content.split(".")[1] + "=="))
        signed = base64.urlsafe_b64encode(expected).rstrip(b"=").decode() == signature
        if signed and self.answer == 204:
            where.append({"claims": claims, "client": self.headers["Client-Id"], "body": body})
        self.reply(self.answer if signed else 403, None if self.answer == 204 else {"message": "pretend"})

    def log_message(self, *args):
        pass


# Helpers --------------------------------------------------------------------------------


def ask(method, address, body=None, headers=None):
    """One request, without following redirects: (status, Location, text)."""
    parts = urllib.parse.urlsplit(address)
    connection = http.client.HTTPConnection(parts.hostname, parts.port, timeout=20)
    data = None if body is None else json.dumps(body)
    connection.request(method, parts.path + (f"?{parts.query}" if parts.query else ""), data, headers or {})
    reply = connection.getresponse()
    return reply.status, reply.getheader("Location") or "", reply.read().decode()


def build(**changes):
    return {"ids": [IDS[0]] + [None] * 11, "dx": 0, "dy": 0, "mode": "scan", "when": 1, **changes}


def send(token, body):
    return ask("POST", f"{SERVER}/build", body, {"Authorization": f"Bearer {token}"})


def log_in(address, channel):
    """What the browser does. Returns where the server sends it at the end."""
    _, twitch_page, _ = ask("GET", address)
    question = dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(twitch_page).query, keep_blank_values=True))
    _, back, _ = ask("GET", f"{SERVER}/callback?code=code-{channel}&state={question['state']}")
    return question, back


def start_worker(twitch_address):
    settings = {
        "EXTENSION_CLIENT_ID": "extension", "EXTENSION_OWNER_ID": "1", "LOGIN_CLIENT_ID": "login",
        "EXTENSION_KEY": KEY, "LOGIN_SECRET": "login-secret",
        "TWITCH_LOGIN": twitch_address, "TWITCH_API": twitch_address,
    }
    words = [word for name, value in settings.items() for word in ("--var", f"{name}:{value}")]
    npx = shutil.which("npx") or sys.exit("This test needs Node.js: https://nodejs.org")
    folder = tempfile.mkdtemp()
    return subprocess.Popen(
        [npx, "--yes", "wrangler@4", "dev", "--port", str(SERVER_PORT), "--ip", "127.0.0.1",
         "--persist-to", folder, "--show-interactive-dev-session=false", *words],
        cwd=HERE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)


def wait_for_worker():
    for _ in range(240):
        try:
            return ask("GET", SERVER + "/")
        except OSError:
            time.sleep(0.5)
    sys.exit("The server did not start.")


# Checks ---------------------------------------------------------------------------------


def check_login():
    opened = []
    webbrowser.open = opened.append
    login = online.Login(PC_PORT)
    pc = StateServer(PC_PORT, {}, login)
    button = f"http://127.0.0.1:{PC_PORT}/connect"
    check("nobody can send before connecting", send("made-up", build())[0] == 401)
    check("a normal website cannot press the button", ask("POST", button, {})[0] == 404 and not opened)
    ask("POST", button, {}, {BUTTON: "1"})
    question, back = log_in(opened[0], 42)
    check("Twitch is asked for no permissions, and shows the account",
          question["scope"] == "" and question["force_verify"] == "true", question)
    check("the browser comes back to this PC", back.startswith(f"http://127.0.0.1:{PC_PORT}/connected?ticket="), back)
    ticket = back.split("ticket=")[1]
    check("a stolen ticket is useless", ask("POST", f"{SERVER}/token", {"ticket": ticket, "word": "guess"})[0] == 403)
    changed = ("A" if ticket[0] != "A" else "B") + ticket[1:]
    check("a changed ticket is refused",
          ask("POST", f"{SERVER}/token", {"ticket": changed, "word": login.word})[0] == 403)
    state = question["state"]
    check("a login note cannot be used as a ticket",
          ask("POST", f"{SERVER}/token", {"ticket": state, "word": login.word})[0] == 403)
    shown = ask("GET", back)[2]
    check("the page says who is connected", "Connected as streamer42" in shown, shown)
    check("Twitch's own token was given back", "user-42" in PretendTwitch.revoked)
    check("a cancelled login is explained", "cancelled" in ask("GET", f"{SERVER}/callback?error=access_denied")[2])
    check("a login that somebody made up is refused", ask("GET", f"{SERVER}/callback?code=code-42&state=x.y")[0] == 400)
    check("/connect refuses other ports and nonsense", ask("GET", f"{SERVER}/connect?challenge=x&port=80")[0] == 400)
    pc.close()


def check_sending():
    token = online.load_token(SERVER)
    check("the token is not for another server", online.load_token("https://somewhere.else") is None)
    sender = twitch.TwitchSender(online.find_connection)
    item = {"name": next(iter(twitch.IDS)), "slot": 0, "x": 0.0135, "y": 0.87593}
    sender.update([item])
    time.sleep(2)
    live, saved = PretendTwitch.live, PretendTwitch.saved
    check("the items reach Twitch", len(live) == 1 and sender.status == "Sending", sender.status)
    first, kept = live[0], saved[0]
    message = json.loads(first["body"]["message"])
    check("only to this streamer's viewers", first["body"]["broadcaster_id"] == first["claims"]["channel_id"] == "42")
    check("signed as the extension's owner", first["claims"]["user_id"] == "1" and first["client"] == "extension")
    check("the right item, to keep for a while", message["ids"][0] == IDS[0] and message["keep"] == 190, message)
    check("also saved for new viewers", kept["body"]["content"] == first["body"]["message"]
          and kept["body"]["segment"] == "developer" and kept["body"]["broadcaster_id"] == "42", kept)
    time.sleep(10)
    check("no needless messages", len(live) == 1, len(live))
    sender.close()
    last = json.loads(live[-1]["body"]["message"])
    check("closing OBS hides the items", last["mode"] == "clear" and not any(last["ids"]), last)

    send(token, build(broadcaster_id="43", extra="<script>", channel="43"))
    check("nobody can add things or choose another channel",
          live[-1]["body"]["broadcaster_id"] == "42" and "script" not in live[-1]["body"]["message"])
    for name, wrong in (("too few slots", {"ids": [1]}), ("text as an item", {"ids": ["x"] * 12}),
                        ("a place off the screen", {"dx": 99}), ("another mode", {"mode": "editor"})):
        check(f"refused: {name}", send(token, build(**wrong))[0] == 400)
    check("refused: a very long message", send(token, build(extra="x" * 9000))[0] == 413)

    PretendTwitch.answer = 429
    check("Twitch asking to slow down is explained", "slow down" in send(token, build())[2])
    PretendTwitch.answer = 403
    check("a wrong Key is explained", "owner" in send(token, build())[2])
    PretendTwitch.answer = 204
    return token


def check_second_login(token):
    login = online.Login(PC_PORT)
    opened = []
    webbrowser.open = opened.append
    login.start()
    login.finish(log_in(opened[0], 42)[1].split("ticket=")[1])
    check("connecting again stops the old token", send(token, build())[0] == 401)
    check("and the new one works", send(online.load_token(SERVER), build())[0] == 200)
    PretendTwitch.live.clear()
    login = online.Login(PC_PORT)
    login.start()
    login.finish(log_in(opened[1], 77)[1].split("ticket=")[1])
    send(online.load_token(SERVER), build())
    check("another streamer gets their own channel", PretendTwitch.live[0]["body"]["broadcaster_id"] == "77")


def main():
    pretend = ThreadingHTTPServer(("127.0.0.1", 0), PretendTwitch)
    threading.Thread(target=pretend.serve_forever, daemon=True).start()
    worker = start_worker(f"http://127.0.0.1:{pretend.server_port}")
    online.server_address = lambda: SERVER
    with tempfile.TemporaryDirectory() as folder:
        os.environ["LOCALAPPDATA"] = folder  # leave your real connection alone
        try:
            wait_for_worker()
            check_login()
            check_second_login(check_sending())
        finally:
            if sys.platform == "win32":  # npx starts more programs, and they have to stop as well
                subprocess.run(["taskkill", "/T", "/F", "/PID", str(worker.pid)], capture_output=True)
            else:
                worker.terminate()
    print(f"\n{sum(results)} of {len(results)} checks passed")


if __name__ == "__main__":
    main()
