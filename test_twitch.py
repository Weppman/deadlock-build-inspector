"""Checks sending items, against a pretend Twitch. Nothing leaves your computer.

    py -3 test_twitch.py
"""
import base64
import hashlib
import hmac
import json
import os
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

from item_finder import online, twitch

SECRET = base64.b64encode(b"a made-up secret for this test!!").decode()
NAMES = {number: name for name, number in twitch.IDS.items()}
SETTINGS = {"client_id": "a" * 30, "secret": SECRET, "channel_id": "123456789"}


def item(name, slot):
    return {"name": name, "slot": slot, "x": 0.0135, "y": 0.87593, "width": 0.028, "height": 0.05}


def decode(text):
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


class PretendTwitch(BaseHTTPRequestHandler):
    received = []
    answer = 204

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        content, signature = self.headers["Authorization"].removeprefix("Bearer ").rsplit(".", 1)
        expected = hmac.new(base64.b64decode(SECRET), content.encode(), hashlib.sha256).digest()
        signed = hmac.compare_digest(decode(signature), expected)
        answer = self.answer if signed else 401
        if answer == 204:
            self.received.append({
                "time": time.monotonic(),
                "claims": json.loads(decode(content.split(".")[1])),
                "client": self.headers["Client-Id"],
                "body": body,
                "items": [NAMES[number] for number in json.loads(body["message"])["ids"] if number],
            })
        reply = b"" if answer == 204 else b'{"message":"pretend problem"}'
        self.send_response(answer)
        self.send_header("Content-Length", str(len(reply)))
        self.end_headers()
        self.wfile.write(reply)

    def log_message(self, *args):
        pass


def check(title, passed):
    print(f"{'ok  ' if passed else 'FAIL'} {title}")
    return passed


def run_checks():
    received = PretendTwitch.received
    sender = twitch.TwitchSender(online.find_connection)
    sender.update([item("Decay", 0)])
    time.sleep(0.6)
    results = [check("nothing is sent before the setup", not received and sender.status == "Not connected")]

    wrong = base64.b64encode(b"another secret, not the right one").decode()
    twitch.save_settings(**{**SETTINGS, "secret": wrong})
    time.sleep(0.8)
    results.append(check("a wrong secret is explained", "twitch_setup.py" in sender.status and wrong not in sender.status))

    twitch.save_settings(**SETTINGS)
    time.sleep(0.8)
    first = received[0]
    claims = first["claims"]
    results += [
        check("it starts at once after the setup", first["items"] == ["Decay"] and sender.status == "Sending"),
        check("the pass is for this channel and expires", claims["channel_id"] == "123456789"
              and claims["role"] == "external" and 0 < claims["exp"] - time.time() <= 180),
        check("it goes to everyone on this channel", first["body"]["target"] == ["broadcast"]
              and first["body"]["broadcaster_id"] == "123456789" and first["client"] == SETTINGS["client_id"]),
    ]

    for number in range(8):  # buying quickly
        sender.update([item(name, slot) for slot, name in enumerate(list(twitch.IDS)[: number + 1])])
        time.sleep(0.25)
    time.sleep(1.5)
    gaps = [after["time"] - before["time"] for before, after in zip(received, received[1:])]
    results += [
        check("never more than one message per second", min(gaps) >= 1),
        check("the last change always arrives", len(received[-1]["items"]) == 8),
    ]
    count = len(received)
    time.sleep(twitch.REPEAT_EVERY)
    results.append(check("the items are repeated for new viewers", len(received) == count + 1))
    full = twitch.make_message([item(name, slot) for slot, name in enumerate(list(twitch.IDS)[-12:])])
    results.append(check("twelve items fit in one message", len(full) < 1024))  # the most the extension reads

    sender.close()
    results.append(check("viewers see nothing after it stops", received[-1]["items"] == []))

    for code, words in ((403, "twitch_setup.py"), (429, "slow down"), (500, "refused")):
        PretendTwitch.answer = code
        try:
            twitch.send(SETTINGS, full)
            said = ""
        except twitch.TwitchError as error:
            said = str(error)
        results.append(check(f"error {code} is explained", words in said and SECRET not in said))
    return results


def main():
    server = HTTPServer(("127.0.0.1", 0), PretendTwitch)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    online.server_address = lambda: ""  # test_server.py tests the other way
    twitch.ADDRESS = f"http://127.0.0.1:{server.server_port}/"
    with tempfile.TemporaryDirectory() as folder:
        os.environ["LOCALAPPDATA"] = folder  # leave your real settings alone
        results = run_checks()
    print(f"\n{sum(results)} of {len(results)} checks passed")


if __name__ == "__main__":
    main()
