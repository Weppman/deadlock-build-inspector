"""Connect the item finder to your own Twitch extension. You only do this once.

    py -3 twitch_setup.py

It asks for three things and sends a test message. README.md says where to find them.
"""
import base64
import binascii
import http.client
import os
import re
import shutil

from item_finder import twitch

CONSOLE = "https://dev.twitch.tv/console/extensions"
CHANNEL_ID = r"\d{1,15}"


def ask(question, check, old="", secret=False):
    """Ask until the answer passes the check. Enter keeps the old answer."""
    if old:
        question += f" [Enter keeps {hide(old) if secret else old}]"
    question += ": "
    while True:
        typed = input(question)
        # Pasting can bring along spaces, quotes or invisible characters.
        answer = "".join(letter for letter in typed if letter.isprintable()).strip(" \"'") or old
        if typed and (secret or looks_like_key(answer)):
            cover(question, typed, hide(answer))
        # The address of the extension's page in the developer console contains the Client ID.
        address = re.search(r"/console/extensions/([a-z0-9]{20,40})(?:/|$)", answer)
        if address:
            answer = address[1]
        problem = check(answer)
        if not problem:
            return answer
        print(f"  {problem}")


def hide(secret):
    return f"{secret[:3]}..."


def cover(question, typed, replacement):
    """Replace the line that was just typed, so the secret does not stay on the screen."""
    width = shutil.get_terminal_size().columns or 80
    lines = (len(question) + len(typed) - 1) // width + 1  # a long line continues on the next
    print(f"\033[{lines}A\r\033[J{question}{replacement}")


# Checks: each returns what is wrong, or None --------------------------------------------


def check_client_id(text):
    if re.fullmatch(CHANNEL_ID, text):
        return "That looks like your channel ID, which is question 3. This one is the extension's Client ID."
    if looks_like_key(text):
        return "That looks like the Key, which is question 2. This one is the extension's Client ID."
    if not re.fullmatch(r"[a-z0-9]{20,40}", text):
        return "A Client ID is about 30 lowercase letters and numbers."
    if not exists_on_twitch(text):
        return (
            "Twitch does not know this Client ID. Copy and paste it instead of typing it: "
            "l and 1, or o and 0, look the same."
        )
    return None


def exists_on_twitch(client_id):
    """Twitch's login page answers "invalid client" when there is no such Client ID."""
    page = f"/oauth2/authorize?client_id={client_id}&redirect_uri=http://localhost&response_type=token"
    connection = http.client.HTTPSConnection("id.twitch.tv", timeout=10)
    try:
        connection.request("GET", page)
        return b"invalid client" not in connection.getresponse().read()
    except (OSError, http.client.HTTPException):
        return True  # cannot tell, and the test message will show it
    finally:
        connection.close()


def looks_like_key(text):
    """A Key is base64: longer than the other values, usually with capitals and a = at the end."""
    try:
        return len(text) >= 40 and len(base64.b64decode(text, validate=True)) >= 16
    except (binascii.Error, ValueError):
        return False


def check_secret(text):
    if re.fullmatch(CHANNEL_ID, text):
        return "That looks like your channel ID, which is question 3. This one is the extension's Key."
    if re.fullmatch(r"[a-z0-9]{30}", text):
        return "That is the Client ID or the Twitch API Client Secret. The Key is under Extension Client Configuration."
    if not looks_like_key(text):
        return "That is not the whole Key. Copy all of it, including a = at the end."
    return None


def check_channel_id(text):
    if not re.fullmatch(CHANNEL_ID, text):
        return "The channel ID is a number, not your name. The extension's Configure page shows it."
    return None


# The questions ---------------------------------------------------------------------------


def ask_everything(old):
    print("\n1. The Client ID: about 30 letters and numbers.")
    print("   You can also paste the address of your extension's page from your browser.")
    client_id = ask("Client ID", check_client_id, old.get("client_id", ""))
    print("\n2. The secret: the Key under Extension Client Configuration.")
    print("   You can see it while you paste it, so do not do this on stream.")
    secret = ask("Key", check_secret, old.get("secret", ""), secret=True)
    print("\n3. Your channel ID: the number on your extension's Configure page.")
    channel_id = ask("Channel ID", check_channel_id, old.get("channel_id", ""))
    return {"client_id": client_id, "secret": secret, "channel_id": channel_id}


def main():
    os.system("")  # lets older Windows terminals understand cover()
    print("Connect the item finder to your Twitch extension. There are 3 questions.")
    print("Paste with Ctrl+V or a right click, then press Enter. Ctrl+C stops.")
    print(f"\nFor the first two, open {CONSOLE}")
    print("Click your extension's name, then Extension Settings. It is not inside a version.")

    settings = twitch.load_settings() or {}
    while True:
        settings = ask_everything(settings)
        print("\nSending a test message to Twitch...")
        try:
            twitch.send(settings, twitch.make_message([], "clear"))
            break
        except twitch.TwitchError as error:
            print(f"It did not work, so nothing was saved yet.\n{error}")
            print("\nTry again. Press Enter at an answer that was right. Check the Key first.")

    twitch.save_settings(**settings)
    print("It works, and your details are saved. Never share the Key with anyone.")
    print(f"They are in {twitch.settings_file()}, not in the project folder.")


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nStopped. Nothing was saved.")
