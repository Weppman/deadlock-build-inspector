"""Gets pictures from OBS through its built-in WebSocket server.

Messages are JSON. "op" says what kind of message it is:
0 hello, 1 identify (log in), 2 logged in, 6 request, 7 answer.
"""
import base64
import hashlib
import json
import os
import uuid
from pathlib import Path

import cv2
import numpy as np
import websocket

TURN_ON = "In OBS, open Tools > WebSocket Server Settings, tick Enable WebSocket server, and press OK."


class ObsError(Exception):
    """The message says what went wrong, in words for the user."""


def read_settings():
    """The port and password, from OBS's own settings file on this computer.

    The password is only used to log in to OBS. It is not stored or shown anywhere else.
    """
    folder = Path(os.environ.get("APPDATA", "")) / "obs-studio" / "plugin_config" / "obs-websocket"
    try:
        settings = json.loads((folder / "config.json").read_text(encoding="utf-8-sig"))
    except (OSError, ValueError):
        raise ObsError(TURN_ON) from None
    if not settings.get("server_enabled"):
        raise ObsError(TURN_ON)
    password = settings.get("server_password", "") if settings.get("auth_required", True) else ""
    return settings.get("server_port", 4455), password


def login_answer(password, hello):
    """OBS never receives the password itself, only proof that we know it."""

    def scramble(text):
        return base64.b64encode(hashlib.sha256(text.encode("utf-8")).digest()).decode("ascii")

    return scramble(scramble(password + hello["salt"]) + hello["challenge"])


class Obs:
    def __init__(self, port, password):
        try:
            self.socket = websocket.create_connection(f"ws://127.0.0.1:{port}", timeout=10)
            hello = self.receive(0)
            login = {"rpcVersion": 1, "eventSubscriptions": 0}
            if "authentication" in hello:
                login["authentication"] = login_answer(password, hello["authentication"])
            self.send(1, login)
        except (OSError, ValueError, websocket.WebSocketException) as error:
            raise ObsError("Could not connect to OBS. Is it open?") from error
        try:
            self.receive(2)
        except (OSError, ValueError, ObsError, websocket.WebSocketException) as error:
            raise ObsError("OBS refused the login. Restart OBS and try again.") from error

    def send(self, op, data):
        self.socket.send(json.dumps({"op": op, "d": data}))

    def receive(self, op):
        while True:
            text = self.socket.recv()
            if not text:
                raise ObsError("OBS closed the connection.")
            message = json.loads(text)
            if message["op"] == op:
                return message["d"]

    def request(self, kind, **data):
        number = uuid.uuid4().hex
        try:
            self.send(6, {"requestType": kind, "requestId": number, "requestData": data})
            answer = self.receive(7)
            while answer["requestId"] != number:
                answer = self.receive(7)
        except (OSError, ValueError, websocket.WebSocketException) as error:
            raise ObsError("Lost the connection to OBS.") from error
        status = answer["requestStatus"]
        if not status["result"]:
            raise ObsError(status.get("comment") or f"OBS refused {kind} (code {status['code']}).")
        return answer.get("responseData") or {}

    def live_scene(self):
        return self.request("GetCurrentProgramScene")["currentProgramSceneName"]

    def picture(self, source):
        """What a scene or source looks like right now, at full size."""
        answer = self.request(
            "GetSourceScreenshot", sourceName=source, imageFormat="jpg", imageCompressionQuality=92
        )
        data = np.frombuffer(base64.b64decode(answer["imageData"].split(",", 1)[1]), np.uint8)
        frame = cv2.imdecode(data, cv2.IMREAD_COLOR)
        if frame is None:
            raise ObsError("OBS sent a picture that could not be read.")
        return frame

    def close(self):
        try:
            self.socket.close()
        except (OSError, websocket.WebSocketException):
            pass
