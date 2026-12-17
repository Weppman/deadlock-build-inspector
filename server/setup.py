"""Put the server on your own Cloudflare account. Only the owner of the extension does this.

    py -3 server/setup.py

You can run it again at any time, for example after changing something in server/src/.
It needs Node.js (https://nodejs.org) for "wrangler", Cloudflare's own upload tool.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG = HERE / "wrangler.jsonc"
ADDRESS_FILE = HERE.parent / "server-address.txt"
DATABASE = "build-inspector"
CLIENT_ID = r"[a-z0-9]{20,40}"
SECRETS = {
    "LOGIN_SECRET": "5. The application's Client Secret: press New Secret on the same page.",
    "EXTENSION_KEY": "6. The extension's Key: Extension Settings, under Extension Client Configuration.",
}


# The upload tool ------------------------------------------------------------------------


def wrangler(*words, read=False):
    """Run wrangler. It shows its own questions and messages, unless we want to read its answer."""
    npx = shutil.which("npx")
    if not npx:
        sys.exit("Node.js is not installed yet. Get the LTS version from https://nodejs.org and open a new window.")
    done = subprocess.run(
        [npx, "--yes", "wrangler@4", *words],
        cwd=HERE,
        stdout=subprocess.PIPE if read else None,
        encoding="utf-8",
    )
    if done.returncode:
        sys.exit("\nThat step did not work. The message above says why. Then run this again.")
    return done.stdout


def deploy():
    """Upload the server. Returns its address, if wrangler tells us."""
    with tempfile.TemporaryDirectory() as folder:
        report = Path(folder) / "report.json"
        os.environ["WRANGLER_OUTPUT_FILE_PATH"] = str(report)  # wrangler writes what it did here
        wrangler("deploy")
        del os.environ["WRANGLER_OUTPUT_FILE_PATH"]
        found = re.search(r"https://[\w.-]+\.workers\.dev", report.read_text("utf-8")) if report.exists() else None
    return found[0] if found else None


# wrangler.jsonc -------------------------------------------------------------------------


def get(name):
    return re.search(rf'"{name}": "([^"]*)"', CONFIG.read_text("utf-8"))[1]


def put(name, value):
    text = re.sub(rf'("{name}": ")[^"]*"', lambda found: f'{found[1]}{value}"', CONFIG.read_text("utf-8"))
    CONFIG.write_text(text, "utf-8")


# Steps ----------------------------------------------------------------------------------


def ask(question, pattern, hint, old=""):
    """Ask until the answer looks right. Enter keeps the old answer."""
    while True:
        answer = input(f"{question}{f' [Enter keeps {old}]' if old else ''}: ").strip(" \"'") or old
        if re.fullmatch(pattern, answer):
            return answer
        print(f"  {hint}")


def prepare_database():
    def find():
        databases = json.loads(wrangler("d1", "list", "--json", read=True))
        return next((one["uuid"] for one in databases if one["name"] == DATABASE), None)

    number = find()
    if not number:
        wrangler("d1", "create", DATABASE, read=True)
        number = find()
    put("database_id", number)
    print("The database is ready.")


def upload():
    address = deploy() or ask(
        "The address of the server, shown above",
        r"https://[\w.-]+\.workers\.dev",
        "It looks like https://build-inspector.YOURNAME.workers.dev",
    )
    ADDRESS_FILE.write_text(address + "\n", "utf-8")
    return address


def set_secrets():
    """Ask for the secrets that Cloudflare does not have yet, or for both."""
    known = {secret["name"] for secret in json.loads(wrangler("secret", "list", "--format", "json", read=True))}
    if known.issuperset(SECRETS) and input("\nReplace the two secrets? [y/N]: ").strip().lower() == "y":
        known = set()
    for name, explanation in SECRETS.items():
        if name not in known:
            set_secret(name, explanation)


def set_secret(name, explanation):
    print(f"\n{explanation}")
    print("Paste it at the next question. It goes straight to Cloudflare and is not saved on this PC.")
    wrangler("secret", "put", name)


def main():
    print("1. Log in to Cloudflare. Your browser may open.")
    wrangler("login")

    print("\n2. Your Twitch extension: https://dev.twitch.tv/console/extensions")
    print("   Click its name, then Extension Settings.")
    put("EXTENSION_CLIENT_ID", ask(
        "The extension's Client ID", CLIENT_ID, "About 30 lowercase letters and numbers.", get("EXTENSION_CLIENT_ID")))
    put("EXTENSION_OWNER_ID", ask(
        "Your own channel ID (you own the extension)", r"\d{1,15}", "It is a number, not your name.",
        get("EXTENSION_OWNER_ID")))

    print("\n3. The database and the server.")
    prepare_database()
    address = upload()

    print("\n4. The login. Open https://dev.twitch.tv/console/apps and press Register Your Application.")
    print("   Name: anything without the word Twitch. Streamers will see it.")
    print(f"   OAuth Redirect URL: {address}/callback")
    print("   Category: Application Integration. Client type: Confidential.")
    print("   Then press Manage. Its Client ID is a different one from the extension's.")
    put("LOGIN_CLIENT_ID", ask(
        "The application's Client ID", CLIENT_ID, "About 30 lowercase letters and numbers.", get("LOGIN_CLIENT_ID")))
    upload()

    set_secrets()

    print(f"\nDone. Your server is {address}")
    print("In OBS, press Start or restart in the script's settings, then Connect with Twitch in the sidebar.")


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nStopped. You can run it again.")
