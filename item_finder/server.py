"""Lets the OBS sidebar ask what the program sees. Only this computer can reach it.

It is also where the browser returns to after the Twitch login.
"""
import html
import json
import sys
import threading
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from .twitch import TwitchError

BUTTON = "X-Build-Inspector"  # only the sidebar sends this
PAGE = """<!doctype html><meta charset="utf-8"><title>{title}</title>
<body style="margin:15vh auto;max-width:30rem;padding:0 1.5rem;background:#0f1a18;color:#f3ead6;
font:17px/1.5 system-ui,sans-serif"><h1>{title}</h1><p>{text}</p>"""


class LocalServer(ThreadingHTTPServer):
    daemon_threads = True
    # On Windows, "reuse" would let two copies of the program share the port without an error.
    allow_reuse_address = sys.platform != "win32"


class StateServer:
    def __init__(self, port, items, login):
        self.items = json.dumps(items).encode("utf-8")
        self.state = {}
        self.bar = b""  # a small JPEG of the item bar
        owner = self

        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                path, _, question = self.path.partition("?")
                if path == "/state":
                    self.reply(json.dumps(owner.state).encode("utf-8"), "application/json")
                elif path == "/items":
                    self.reply(owner.items, "application/json")
                elif path == "/bar.jpg" and owner.bar:
                    self.reply(owner.bar, "image/jpeg")
                elif path == "/connected":
                    ticket = urllib.parse.parse_qs(question).get("ticket", [""])[0]
                    self.reply(finish_login(ticket), "text/html; charset=utf-8")
                else:
                    self.send_error(404)

            def do_POST(self):
                # Normal websites cannot send this header: do_OPTIONS only allows it for pages on disk.
                if self.path == "/connect" and self.headers[BUTTON]:
                    login.start()
                    self.reply(b"{}", "application/json")
                else:
                    self.send_error(404)

            def do_OPTIONS(self):
                self.reply(b"", "text/plain")

            def reply(self, body, kind):
                self.send_response(200)
                self.send_header("Content-Type", kind)
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "no-store")
                # The sidebar is opened from disk, which browsers treat as another website.
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Access-Control-Allow-Private-Network", "true")
                if self.headers["Origin"] in ("null", "file://"):
                    self.send_header("Access-Control-Allow-Headers", BUTTON)
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, *args):
                pass

        def finish_login(ticket):
            try:
                name = login.finish(ticket)
                title, text = f"Connected as {name}", "You can close this page. OBS now sends your items by itself."
            except TwitchError as error:
                title, text = "Not connected", str(error)
            return PAGE.format(title=html.escape(title), text=html.escape(text)).encode("utf-8")

        self.server = LocalServer(("127.0.0.1", port), Handler)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def close(self):
        self.server.shutdown()
        self.server.server_close()
