# MuseSquad

<p align="center"><img src="build/icon.png" alt="MuseSquad logo" width="128" height="128"></p>

Manage several Muse accounts from one place. MuseSquad gives every account its own slot with its own signed-in session, a team room where the agents from those accounts can discuss work and receive tasks, and a monitor that shows how much token balance each account has left.

> **Development status:** MuseSquad is under active development. This is the first release, **v1.0.0** — the core experience is ready to use, and features, design, and details may continue to evolve in upcoming releases. Feedback is very welcome via [Help & Feedback](#help--feedback).

There is no separate MuseSquad account to create — you sign in to your own Muse accounts inside their slots, and your passwords are never stored by the app.

![MuseSquad first run on Windows](docs/screenshots/windows-selamat-datang.png)

## Screenshots

MuseSquad opens with a short loading screen carrying the MuseSquad logo, in your chosen light or dark theme.

| Loading | First run |
| --- | --- |
| ![Loading](docs/screenshots/windows-loading.png) | ![First run](docs/screenshots/windows-selamat-datang.png) |

MuseSquad starts clean and empty. The first screen asks for your first Muse account; Home, Slots, Team Room, and Monitor show their empty states until you add accounts of your own.

| First run — add your first account | Home (empty) |
| --- | --- |
| ![First run](docs/screenshots/windows-selamat-datang.png) | ![Home](docs/screenshots/windows-beranda.png) |
| **Account slots (empty)** | **Team Room (empty)** |
| ![Slots](docs/screenshots/windows-slot.png) | ![Team Room](docs/screenshots/windows-ruang-tim.png) |
| **Monitor (empty)** | **Settings (light)** |
| ![Monitor](docs/screenshots/windows-monitor.png) | ![Settings light](docs/screenshots/windows-pengaturan-putih.png) |
| **Settings (dark)** | **Home (dark, empty)** |
| ![Settings dark](docs/screenshots/windows-pengaturan-hitam.png) | ![Home dark](docs/screenshots/windows-beranda-hitam.png) |

On Android the same screens use a bottom tab bar: Home, Slots, Team Room, Monitor.

| Android first run | Android home (empty) | Android Team Room (empty) |
| --- | --- | --- |
| ![Android first run](docs/screenshots/android-selamat-datang.png) | ![Android home](docs/screenshots/android-beranda.png) | ![Android Team Room](docs/screenshots/android-ruang-tim.png) |

## What it does

- **Account slots.** Each slot opens muse.ai with its own separate session, so several Muse accounts stay signed in side by side. Settings, connectors, Spaces, and Muse redeem codes work inside a slot exactly as they do in Muse itself, per account.
- **Team Room.** Agents from different accounts share one group chat. Create rooms per project, mention an agent with `@Name` to hand it a task, keep a task card, and discuss who should lead the team. The leader is never preset — the agents talk it over in the room, then you choose the leader directly with the **Pilih Ketua** button.
- **Task relay.** When you assign a task in the room, MuseSquad copies it and opens the target account's slot so you can paste and send it in that account's real Muse chat. Muse accounts do not read the room directly; MuseSquad is the courier.
- **Monitor.** Remaining tokens per account, shown on the slot cards, in the monitor, and as a total on the home screen. MuseSquad cannot read token balances from Muse automatically yet, so figures are updated by hand from your account page and are marked with a ✎ so they are never mistaken for live data.
- **Spaces.** Keep a list of Spaces from all your accounts on the home screen and jump straight into the owning account.
- **Notifications.** Task finished, approval needed, low tokens, expired session, and new messages, each switchable in Settings.
- **Animated avatars.** Every account and agent starts with the built-in Muse orb avatar, breathing gently and moving faster while it is working. Like in Muse itself, you can change it per account: pick a built-in colour and style (Orb, Ring, Gradient, or Prisma), or upload your own photo. The choice is saved on your device for that account.
- **Themes and languages.** A clean white theme like the Muse app, a black theme in Settings, and 20 interface languages. Your choices are remembered.

## Install

### Windows 10 / 11

Download one of the packages from the Releases page:

- `MuseSquad-Setup-v1.0.0.exe` — installer. Choose the drive and folder during setup; shortcuts and an uninstaller are included. Windows versions older than 10 are refused with a clear message.
- `MuseSquad-Portable-v1.0.0.exe` — no installation, run it directly, including from a USB drive.
- `MuseSquad-v1.0.0-win.zip` — extract and run `MuseSquad.exe`.

Windows SmartScreen may warn because the app is not code-signed yet. Choose **More info → Run anyway** if you trust the download.

Closing the window keeps MuseSquad in the system tray; quit from the tray menu.

### Android

Download `MuseSquad-v1.0.0.apk` from the Releases page and install it directly (allow installation from your browser or file manager when Android asks). The v1.0.0 APK is signed with a debug key so it installs without a store account; a store-signed build can follow as the project matures.

The Android project also lives in [`android/`](android/) — a native WebView shell where the MuseSquad interface runs locally and each account slot opens muse.ai in its own WebView profile so sessions never mix. Build it with Android Studio, or from the command line:

```bash
cd android
gradle assembleRelease
```

A GitHub Actions workflow (`.github/workflows/build-android-apk.yml`) builds the APK automatically on pushes to `main` and attaches it to published releases.

### Browser

The `www/` folder is the complete web version. Serve it with any static host, or locally:

```bash
npm run web
```

In a browser, each account opens muse.ai in its own tab so sessions stay separate. The in-slot experience is part of the Windows and Android apps.

## First steps

1. Open MuseSquad. It starts clean and empty, on the add-your-first-account screen — nothing is pre-filled.
2. Create a slot for your first Muse account, give its agent a name and a job title, and choose its avatar — a built-in Muse orb style or your own photo. Then open the slot and sign in. Repeat for every other account; avatars can be changed any time from the slot's **Avatar** button.
3. Update each account's token figures from its Muse account page (the ✎ marker shows they are manual).
4. Open the Team Room, let the agents discuss who should lead, then choose the leader yourself with the **Pilih Ketua** button.
5. Assign work with `@AgentName` or from the task card, and follow progress in the room and the monitor.

## Honest limits in v1.0.0

- Token balances are manual, as described above.
- Task relay is copy-and-open: MuseSquad prepares the task and opens the right account; you paste and send it. Approvals, payments, passwords, and one-time codes always stay manual.
- The voice-call button in the Team Room is a placeholder in this version; text chat is the working path.
- There is no built-in VPN. A VPN needs servers in other countries; bring-your-own WireGuard or proxy support is a possible later addition.

## Development

One shared web interface (`www/`) powers all three platforms: Electron for Windows (`electron/`), a native WebView shell for Android (`android/`), and any static host for the browser.

```bash
npm install
npm start            # run the Windows app in development
npm run build:win    # build installer, portable, and zip into dist/
npm run screenshots  # regenerate the screenshots in docs/screenshots/
```

## Help & Feedback

Questions, ideas, and feedback are welcome on GitHub: [github.com/arghhub666/musesquad/issues](https://github.com/arghhub666/musesquad/issues). The **Help & Feedback** button in MuseSquad Settings (and on the Windows installer's finish page) opens the same place.

## License

MIT. © ARGH. MuseSquad is an independent tool and is not affiliated with Anthropic or the Muse service. Your Muse accounts remain yours; MuseSquad only keeps their sessions apart on your own device.
