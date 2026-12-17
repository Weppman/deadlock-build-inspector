# Build Inspector for Deadlock

Shows your Deadlock items to your Twitch viewers. They hover over your items, open your whole
build, or search the item shop.

Your items are recognised from the picture in OBS and sent by themselves. You do not choose a
window or fill in slots. It never touches the game or your mouse.

This combines two projects: the viewer, the item shop and the browser capture in `extension/` are
by a friend, and the recognition from OBS is from the Deadlock item finder.

## Install

**You need:** 64-bit Windows, OBS 28 or newer, and Deadlock filling the whole OBS picture on a 16:9
screen.

1. Close OBS.
2. Download the newest `Build-Inspector-...-Setup.exe` from this project's **Releases** page and run
   it. Windows may warn you, because the installer is not signed: choose **More info > Run anyway**.
3. Open OBS. In **Tools > WebSocket Server Settings**, tick **Enable WebSocket server** and press
   **OK**.
4. Choose **Docks > Build Inspector** and press **Connect with Twitch**.
5. On Twitch, install the Build Inspector extension and activate it as an overlay.

You do this once. After that it starts and stops together with OBS. To update, run a newer installer.
To remove it, use **Settings > Apps** in Windows, and then delete its row in **Docks > Custom Browser
Docks**.

If you used the script `build-inspector.lua` or `item-finder.lua` before, remove it in
**Tools > Scripts**. You stay connected to Twitch.

## For the owner: the server and the extension

Only one person does this. Everybody else uses that person's server and extension.

1. Make a free account at https://dash.cloudflare.com and install Node.js (LTS) from
   https://nodejs.org.
2. At https://dev.twitch.tv/console/extensions, create an extension of the type
   **Video - Fullscreen**, or open the version you have. To change a version in Hosted Test, first
   move it back to **Local Test** in **Status**.
3. In **Asset Hosting**, set Video - Fullscreen View Path to `viewer.html`, and Config Path and Live
   Config Path to `dashboard.html`.
4. In **Capabilities**, under **Select how you will configure your Extension**, choose **Extension
   Configuration Service** and save. Leave the version fields empty.
5. In **Files**, upload `build-inspector-extension.zip`. In **Status**, move it to **Hosted Test**.
6. Run `py -3 server/setup.py` in this folder and follow its questions.
7. Make a release, as described below, or run the script while you work on it.

In Hosted Test, only you and the accounts in the version's **Access** tab see the extension. To open
it to everyone, submit it for review in the **Status** tab. `server-address.txt` tells the program
which server to use, so include it when you share this folder. It is not a secret.

After changing something in `server/src/`, run `py -3 server/setup.py` again. Enter keeps every
answer.

### Make a release

GitHub builds the installer, tests it on Windows and adds it to the Releases page:

1. Change the number in `plugin/version.txt`, for example to `1.0.1`, and commit and push it.
2. Push a tag with the same number: `git tag v1.0.1`, then `git push origin v1.0.1`.

You can follow it on the **Actions** page. The text of the release is `plugin/release-notes.md`.

### Run it from this folder, without the installer

This is for changing the code. You need Python 3.10 or newer. Run `install.bat` once, and add
`build-inspector.lua` in **Tools > Scripts**. Uninstall the plugin first: only one of them can run.

### What goes where

    OBS picture -> item reader on your PC -> server on Cloudflare -> Twitch -> viewer's browser

- The picture never leaves your PC. Only 12 item numbers, two small offsets and the time do.
- The server checks your token, signs the message with the extension's Key and gives it to Twitch:
  once as a live message, and once as a saved build for people who start watching later.
- The database holds one line per streamer: channel ID, a hash of the token, and the date.
- The Key and the login secret are only on Cloudflare. Your own token is in
  `%LOCALAPPDATA%\DeadlockItemFinder`, not in this folder.

### Without a server

You can also send straight to Twitch with the Key of your own extension. Delete
`server-address.txt` and run `py -3 twitch_setup.py` once.

## Without OBS

Somebody who does not want to install anything can use the extension's live panel: press **Capture
window** or **Open capture window** and choose Deadlock. A browser asks for the window every time;
no website can skip that. It does remember where the item bar is. While OBS sends your items, the
panel shows **From OBS** and you do not need it.

## Seeing your changes

| You changed | Do this |
|---|---|
| Python files | Press **Start or restart** in the script's settings, or make a new installer |
| `build-inspector.lua` or `lua/` | Press reload in Tools > Scripts |
| `dock/` | Restart OBS |
| `server/src/` | Run `py -3 server/setup.py` |
| `extension/` | Run `py -3 make_extension.py` and upload the new zip to Twitch |

`py -3 simulate_twitch.py` shows what viewers get in a pretend Twitch player. To see messages while
you work on it, press **Stop** and run `py -3 live.py` yourself.

After a Deadlock patch, run `py -3 update_items.py` for the recognition and
`py -3 tools/refresh.py` for what viewers read. The second one only shows the changes until you add
`--apply`.

## Use on a screenshot

    py -3 find_items.py screenshots/match1.png           search a saved screenshot
    py -3 find_items.py                                  take a screenshot and search it
    py -3 find_items.py --setup screenshots/match1.png   show it where your items are

Each search writes three files to `results/`:

- `.png`: the screenshot with every found item numbered
- `.json`: names and positions, as shares of the picture so they fit any video size
- `.html`: a page where you can hover over the items, like a viewer would

## How it works

| File | Job |
|---|---|
| `find_items.py` | The program you run |
| `item_finder/icons.py` | Loads the PNGs and resizes them to the size on screen |
| `item_finder/finder.py` | The matching. Start reading at `find_at_size()` |
| `item_finder/cooldown.py` | Recognises darkened items that are on cooldown |
| `plugin/plugin.c` | The OBS plugin. Starts and stops the Python program and adds the sidebar |
| `plugin/build.py`, `plugin/installer.nsi` | Make the installer |
| `build-inspector.lua`, `lua/` | Does the same as the plugin, as an OBS script |
| `run_in_background.py` | Runs `live.py` without a window |
| `live.py` | Watches OBS while you play |
| `item_finder/slots.py` | The fast version for live use. Reads the 12 known slots |
| `item_finder/tracker.py` | Decides what you really have, and notices changes |
| `item_finder/obs.py` | Gets pictures from OBS |
| `item_finder/server.py` | Answers the sidebar |
| `dock/` | The OBS sidebar |
| `item_finder/twitch.py` | Sends the items to your viewers |
| `item_finder/online.py` | Connects to the server: the login, the token and sending |
| `server/src/` | The server. Start reading at `index.js` |
| `server/setup.py` | Puts the server on Cloudflare |
| `server/test_server.py` | Checks the server on your PC, with a pretend Twitch |
| `twitch_setup.py` | Only without a server: saves your own extension's details |
| `item_finder/build.py` | Turns the items into the message that the extension reads |
| `extension/` | What viewers see (`viewer`), and the streamer's panel (`dashboard`, `capture`) |
| `make_extension.py` | Packs that folder into a zip |
| `simulate_twitch.py`, `simulator/` | A pretend Twitch player to try it in |
| `item_finder/output.py` | Writes the results |
| `items.json` | What each item does: price, effects, cooldowns and stats |
| `update_items.py` | Refreshes `items.json` after a Deadlock patch |
| `test_live.py` | Checks the live reader and the change tracking |
| `test_twitch.py` | Checks the sending, against a pretend Twitch |
| `test_finder.py` | Checks the finder on the screenshots in `test_data/` and on made-up ones |

Each icon is slid over the item area and scored twice:

- **Colour:** normalised cross-correlation, using only the parts you can see in the game.
- **Edges:** whether the lines in the icon run in the same places and directions.

The final score is the average. Colour alone was fooled by blurry backgrounds.

The game changes the pictures in two ways, so those parts are not compared. See
`visible_part()` in `icons.py`:

- Items with an active effect are cut into a circle.
- The top right corner is covered by the tier (I to IV).

On cooldown, an icon goes dark and is uncovered clockwise. `cooldown.py` tries every
position of that "clock hand" and compares the bright and dark parts separately.

## If something is wrong

| Problem | Try |
|---|---|
| The sidebar says "Not running" | Choose **Tools > Restart Build Inspector**. The log is in `%LOCALAPPDATA%\DeadlockItemFinder\runtime` |
| "Python did not start" (script only) | Install Python, or type your own command in the script's settings, such as `py -3.12` |
| "missing the package" | Run `install.bat` again |
| "This PC is not connected" | Press **Connect with Twitch** again. Connecting on a second PC disconnects the first |
| "Its owner should check the server's Key" | The owner runs `py -3 server/setup.py` again and replaces the secrets |
| "Twitch did not accept the extension's details" | Copy the Client ID and the Key again and run `twitch_setup.py` |
| The sidebar says "Sending" but you see nothing on Twitch | Check that you are live, logged in as the owner, and that the extension is activated as an overlay |
| Items are missed | Lower `threshold` in `config.json`, for example to 0.65 |
| Wrong items appear | Raise `threshold`, for example to 0.75 |
| Nothing is found | Run `--setup` again and draw the second box tightly |
| "close call with ..." | Two icons look alike at this size. Check which one is right |

Item stats come from [deadlock-data](https://github.com/deadlock-wiki/deadlock-data) (MIT
licence), which the Deadlock Wiki fills from the game files.

Item artwork is from Deadlock, © Valve Corporation, collected from the
[Deadlock Wiki](https://deadlock.wiki/Items) on 16 December 2026.
