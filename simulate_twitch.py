"""Try the Twitch extension in a pretend Twitch player. Nothing is sent to Twitch.

    py -3 simulate_twitch.py

It plays the screenshots in test_data/ as if they were a stream, with Twitch's
controls over the bottom of the video and a delay you can change.
"""
import json
import webbrowser
from http.server import SimpleHTTPRequestHandler
from urllib.parse import parse_qs, urlparse

import find_items
from item_finder.icons import load_icons, read_image
from item_finder.output import hover_areas
from item_finder.server import LocalServer
from item_finder.slots import SlotReader
from item_finder.twitch import make_message

PORT = 8323
REAL_HELPER = b"https://extension-files.twitch.tv/helper/v1/twitch-ext.min.js"
FAKE_HELPER = b"/simulator/fake_helper.js"
messages = {}


def prepare_messages():
    """Read the items from the screenshots, like live.py does from OBS."""
    items = find_items.load_items()
    config = find_items.DEFAULTS
    reader = SlotReader(load_icons(find_items.ROOT / "icons", items), config["item_size"], config["threshold"])
    for picture in sorted((find_items.ROOT / "test_data").glob("*.png")):
        frame = read_image(picture)
        filled = [(slot, match) for slot, match in enumerate(reader.read(frame)) if match]
        areas = hover_areas([match for _, match in filled], frame)
        for area, (slot, _) in zip(areas, filled):
            area["slot"] = slot
        messages[picture.stem] = areas
    # A third "scene" where one item was sold, to see a change arrive at the right moment.
    messages["sold"] = messages["match1"][:-1]
    messages["none"] = []


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(find_items.ROOT), **kwargs)

    def do_GET(self):
        address = urlparse(self.path)
        if address.path == "/":
            self.reply((find_items.ROOT / "simulator" / "simulator.html").read_bytes(), "text/html")
        elif address.path == "/message":
            question = parse_qs(address.query)
            message = make_message(messages[question["scene"][0]])
            self.reply(json.dumps(message).encode(), "application/json")
        elif address.path.startswith("/extension/") and address.path.endswith(".html"):
            # The same page as on Twitch, except that it talks to our pretend Twitch.
            page = (find_items.ROOT / address.path.lstrip("/")).read_bytes()
            self.reply(page.replace(REAL_HELPER, FAKE_HELPER), "text/html")
        else:
            super().do_GET()

    def reply(self, body, kind):
        self.send_response(200)
        self.send_header("Content-Type", kind + "; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self):
        # The same rules as on Twitch, so a forbidden script fails here too.
        self.send_header("Content-Security-Policy", "default-src 'self'; img-src * data: blob:")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


def main():
    print("Preparing the items...")
    prepare_messages()
    server = LocalServer(("127.0.0.1", PORT), Handler)
    address = f"http://127.0.0.1:{PORT}/"
    print(f"Open {address} (Ctrl+C to stop)")
    webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
