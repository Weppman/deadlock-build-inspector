"""Watch your item bar while you play.

    py -3 live.py

Normally the OBS plugin (or build-inspector.lua) starts this together with OBS. It reads the live scene from OBS once
a second, works out which items you have, shows them in the OBS sidebar (dock/dock.html) and
sends them to your viewers. Stop it with Ctrl+C.
"""
import json
import os
import sys
import time

import cv2

import find_items
from item_finder import online
from item_finder.icons import load_icons
from item_finder.obs import Obs, ObsError, read_settings
from item_finder.output import hover_areas
from item_finder.server import StateServer
from item_finder.slots import SlotReader
from item_finder.tracker import Tracker
from item_finder.twitch import TwitchSender

ROOT = find_items.ROOT
PORT = 8322  # dock/dock.js uses the same number
SECONDS_BETWEEN_LOOKS = 1.0
SECONDS_BETWEEN_RETRIES = 3.0
SECONDS_TO_WAIT_FOR_PORT = 15.0  # an older copy may still be closing


class Live:
    def __init__(self, items, config, server, state_folder):
        icons = load_icons(ROOT / "icons", items)
        self.reader = SlotReader(icons, config["item_size"], config["threshold"])
        self.tracker = Tracker(items)
        self.server = server
        self.state_file = state_folder / "live_items.json"
        self.twitch = TwitchSender(online.find_connection)
        self.message = None
        self.saved = None

    def look(self, obs):
        """One look at the screen."""
        started = time.perf_counter()
        scene = obs.live_scene()
        frame = obs.picture(scene)
        received = time.perf_counter()
        results = self.reader.read(frame)
        self.tracker.update(results, time.time())
        finished = time.perf_counter()

        filled = [(number, slot.match) for number, slot in enumerate(self.tracker.slots) if slot.match]
        areas = hover_areas([match for _, match in filled], frame)
        for area, (number, match) in zip(areas, filled):
            area["slot"] = number
            area["cooldown"] = None if match.cooldown is None else round(float(match.cooldown), 2)
        self.server.bar = self.picture_of_bar(frame)
        self.publish(
            connected=True,
            message=None,
            scene=scene,
            items=areas,
            picture_ms=round((received - started) * 1000),
            reading_ms=round((finished - received) * 1000),
        )
        self.twitch.update(areas)
        self.save(areas)

    def picture_of_bar(self, frame):
        """The item bar as the program sees it, for the sidebar."""
        size, (x, y) = self.reader.size, self.reader.slots[0]
        right, bottom = self.reader.slots[-1]
        edge = size // 6
        part = frame[max(0, y - edge) : bottom + size + edge, max(0, x - edge) : right + size + edge]
        return cv2.imencode(".jpg", part, [cv2.IMWRITE_JPEG_QUALITY, 85])[1].tobytes() if part.size else b""

    def publish(self, connected, message, scene=None, items=(), **timing):
        self.server.state = {
            "connected": connected,
            "message": message,
            "scene": scene,
            "items": list(items),
            "changes": list(self.tracker.changes),
            "twitch": self.twitch.status,
            "can_connect": bool(online.server_address()),
            **timing,
        }

    def save(self, areas):
        """Keep live_items.json up to date, for other programs that want to use it."""
        wanted = ("name", "x", "y", "width", "height")
        text = json.dumps([{key: area[key] for key in wanted} for area in areas], indent=2)
        if text == self.saved:
            return
        temporary = self.state_file.with_suffix(".tmp")
        temporary.write_text(text, encoding="utf-8")
        os.replace(temporary, self.state_file)
        self.saved = text

    def problem(self, message):
        if message != self.message:
            print(message)
            self.message = message
        self.server.bar = b""
        self.twitch.update([])
        self.publish(connected=False, message=message)

    def run(self, should_stop):
        obs = None
        shown = 0.0  # time of the last change that was printed
        while not should_stop():
            started = time.perf_counter()
            try:
                if obs is None:
                    obs = Obs(*read_settings())
                    print("Connected to OBS. Watching your items.")
                    self.message = None
                self.look(obs)
                wait = SECONDS_BETWEEN_LOOKS
            except ObsError as error:
                if obs:
                    obs.close()
                obs = None
                self.problem(str(error))
                wait = SECONDS_BETWEEN_RETRIES
            for change in self.tracker.changes:
                if change["time"] > shown:
                    print(time.strftime("%H:%M:%S ", time.localtime(change["time"])), change["text"])
            if self.tracker.changes:
                shown = self.tracker.changes[-1]["time"]
            # Sleep in short naps, to stop quickly when asked.
            while time.perf_counter() - started < wait and not should_stop():
                time.sleep(0.1)
        if obs:
            obs.close()


def start_server(items):
    give_up = time.perf_counter() + SECONDS_TO_WAIT_FOR_PORT
    while True:
        try:
            return StateServer(PORT, items, online.Login(PORT))
        except OSError:
            if time.perf_counter() > give_up:
                sys.exit("live.py is already running, or another program is using its port.")
            time.sleep(0.5)


def main(should_stop=lambda: False, state_folder=ROOT):
    items = find_items.load_items()
    server = start_server(items)
    print(f"Sidebar page for OBS: {(ROOT / 'dock' / 'dock.html').as_uri()}")
    live = Live(items, find_items.load_config(), server, state_folder)
    try:
        live.run(should_stop)
    except KeyboardInterrupt:
        pass
    finally:
        live.twitch.close()
        server.close()
    print("Stopped.")


if __name__ == "__main__":
    main()
