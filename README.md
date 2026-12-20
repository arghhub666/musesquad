# MuseSquad

<p align="center"><img src="www/icon.png" alt="MuseSquad logo" width="128" height="128"></p>

<p align="center">
  <a href="https://github.com/arghhub666/musesquad/actions/workflows/ci.yml"><img src="https://github.com/arghhub666/musesquad/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/arghhub666/musesquad/releases"><img src="https://img.shields.io/github/v/release/arghhub666/musesquad" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20Android-lightgrey.svg" alt="Platform: Windows and Android">
</p>

Manage several AI accounts from one place — **Muse, Claude, Gemini, Antigravity, and Flow**. MuseSquad gives every account its own slot with its own signed-in session opening that service's official website inside the app, a team room where the agents from those accounts can discuss work and receive tasks, and a monitor that shows how much token balance each account has left.

> **Development status:** MuseSquad is under active development. **v2.0.0** adds multi-service slots (Muse, Claude, Gemini, Antigravity, Flow), broadcast and relay tasks, scheduled tasks and templates, a dashboard with token history, history search, a PIN lock, per-account theme, language and proxy settings, and backup export/import. Features, design, and details may continue to evolve in upcoming releases. Feedback is very welcome via [Help & Feedback](#help--feedback).

There is no separate MuseSquad account to create — you sign in to your own accounts inside their slots, and your passwords are never stored by the app.

![MuseSquad demo](docs/screenshots/demo.gif)

[![Agensi Skill](https://img.shields.io/badge/Agensi-MuseSquad_Skill-7c3aed?style=for-the-badge)](https://agensi.io/skills/musesquad-multi-agent-setup-task-planner) [![Free Quick Start](https://img.shields.io/badge/Agensi-Free_Quick_Start-059669?style=for-the-badge)](https://agensi.io/skills/musesquad-quick-start)

**Agent skills for MuseSquad:** [MuseSquad Quick Start](https://agensi.io/skills/musesquad-quick-start) (free) gets your first slots running in minutes. [MuseSquad Multi-Agent Setup & Task Planner](https://agensi.io/skills/musesquad-multi-agent-setup-task-planner) adds full slot planning, splitting one big job across agents, reusable templates, and sign-in troubleshooting.

![MuseSquad first run on Windows](docs/screenshots/windows-welcome.png)

## Screenshots

The screenshots below show the v2.0.0 interface — multi-service slots, the Tasks workspace, the dashboard, and more. See the [changelog](CHANGELOG.md) for what changed per version.

MuseSquad opens with a short loading screen carrying the MuseSquad logo, in your chosen light or dark theme.

| Loading | First run |
| --- | --- |
| ![Loading](docs/screenshots/windows-loading.png) | ![First run](docs/screenshots/windows-welcome.png) |

MuseSquad starts clean and empty. The first screen asks for your first Muse account; Home, Slots, Team Room, Tasks, and Monitor show their empty states until you add accounts of your own.

| First run — add your first account | Home (empty) |
| --- | --- |
| ![First run](docs/screenshots/windows-welcome.png) | ![Home](docs/screenshots/windows-home.png) |
| **Account slots (empty)** | **Team Room (empty)** |
| ![Slots](docs/screenshots/windows-slot.png) | ![Team Room](docs/screenshots/windows-team-room.png) |
| **Tasks workspace** | **Monitor (empty)** |
| ![Tasks](docs/screenshots/windows-tasks.png) | ![Monitor](docs/screenshots/windows-monitor.png) |
| **Settings (light)** | **Settings (dark)** |
| ![Settings light](docs/screenshots/windows-settings-light.png) | ![Settings dark](docs/screenshots/windows-settings-dark.png) |
| **Home (dark, empty)** | **Add account** |
| ![Home dark](docs/screenshots/windows-home-dark.png) | ![Add account](docs/screenshots/windows-avatar.png) |

On Android the same screens use a bottom tab bar: Home, Slots, Team Room, Tasks, Monitor.

| Android first run | Android home (empty) | Android Team Room (empty) |
| --- | --- | --- |
| ![Android first run](docs/screenshots/android-welcome.png) | ![Android home](docs/screenshots/android-home.png) | ![Android Team Room](docs/screenshots/android-team-room.png) |

## What it does

- **Multi-service account slots.** When you add an account you choose its service — Muse, Claude, Gemini, Antigravity, or Flow — and the slot opens that service's official website (muse.ai, claude.ai, gemini.google.com, antigravity.google, labs.google/fx/tools/flow) with its own separate session, so accounts stay signed in side by side. MuseSquad is not a wrapper of any official app. Sign-in status is detected automatically from the slot, so a signed-in account shows as Active.
- **Broadcast and relay tasks.** Write a task once in the Tasks tab, choose the accounts, and MuseSquad copies the task and opens each slot in turn — paste and send it there. Relay Chain keeps your chosen order account by account.
- **Scheduled tasks and templates.** Save reusable task templates, and schedule tasks that notify you and open the chosen account when due while MuseSquad is running.
- **Dashboard and token history.** Monitor shows every account's status, current task, tokens, and a 7-day token history chart.
- **History search.** Search Team Room messages, tasks, notifications, Spaces, and accounts from one box.
- **PIN lock.** Protect the app with a 4–8 digit PIN, set in Settings.
- **Per-account theme, language, and proxy.** Each account can carry its own theme and interface language while its slot is open, and its own proxy setting (applied to the slot session on Windows; stored on Android).
- **Backup and transfer.** Export all MuseSquad data to a JSON backup and import it on another device.
- **Team Room.** Agents from different accounts share one group chat. Create rooms per project, mention an agent with `@Name` to hand it a task, keep a task card, and discuss who should lead the team. The leader is never preset — the agents talk it over in the room, then you choose the leader directly with the **Choose Team Leader** button.
- **Task relay.** Assign work in the room and MuseSquad prepares the task and opens the target account's slot, ready to send in that account's Muse chat — one smooth flow from team discussion to execution.
- **Monitor.** Remaining tokens per account, shown on the slot cards, in the monitor, and as a total on the home screen. Keep the figures current from each account page with the **Update Tokens** button.
- **Spaces.** Keep a list of Spaces from all your accounts on the home screen and jump straight into the owning account.
- **Notifications.** Task finished, approval needed, low tokens, expired session, and new messages, each switchable in Settings.
- **Animated avatars.** Every account and agent starts with the built-in Muse orb avatar, breathing gently and moving faster while it is working. Like in Muse itself, you can change it per account: pick a built-in colour and style (Orb, Ring, Gradient, or Prisma), or upload your own photo. The choice is saved on your device for that account.
- **Themes and languages.** A clean white theme like the Muse app, a black theme in Settings, and 20 interface languages. English is the default, and your choices are remembered.

## Install

### Windows 10 / 11

Download one of the packages from the Releases page:

- `MuseSquad-Setup-v2.0.0.exe` — installer. Choose the drive and folder during setup; shortcuts and an uninstaller are included. Windows versions older than 10 are refused with a clear message.
- `MuseSquad-Portable-v2.0.0.exe` — no installation, run it directly, including from a USB drive.


Closing the window keeps MuseSquad in the system tray; quit from the tray menu.

### Android

Download `MuseSquad-v2.0.0.apk` from the [Releases page](https://github.com/arghhub666/musesquad/releases) and install it directly (allow installation from your downloads or file manager when Android asks). The Android app runs the same MuseSquad interface locally, with each account slot in its own WebView profile so sessions never mix.


## First steps

1. Open MuseSquad. It starts clean and empty, on the add-your-first-account screen — nothing is pre-filled.
2. Create a slot for your first Muse account, give its agent a name and a job title, and choose its avatar — a built-in Muse orb style or your own photo. Then open the slot and sign in. Repeat for every other account; avatars can be changed any time from the slot's **Avatar** button.
3. Keep each account's token figures current from its Muse account page with the **Update Tokens** button.
4. Open the Team Room, let the agents discuss who should lead, then choose the leader yourself with the **Choose Team Leader** button.
5. Assign work with `@AgentName` or from the task card, and follow progress in the room and the monitor.

## Roadmap

MuseSquad is under active development. The roadmap focuses on a richer Team Room experience, deeper monitor insights, and continued polish across Windows and Android — shaped by feedback from the community.

## Development

One shared interface (`www/`) powers both platforms, with Electron for Windows (`electron/`). The Android app is distributed as an APK on the [Releases page](https://github.com/arghhub666/musesquad/releases).

```bash
npm install
npm start              # run the Windows app in development
npm run build:win      # build installer, portable, and zip into dist/
npm run screenshots    # regenerate the screenshots in docs/screenshots/
node scripts/check.js  # run the repository checks (same as CI)
```

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Changes per version are listed in [CHANGELOG.md](CHANGELOG.md), and security reports are covered in [SECURITY.md](SECURITY.md).

## Help & Feedback

Questions, ideas, and feedback are welcome on GitHub: [github.com/arghhub666/musesquad/issues](https://github.com/arghhub666/musesquad/issues). The **Help & Feedback** button in MuseSquad Settings (and on the Windows installer's finish page) opens the same place.

## License

[MIT](LICENSE). © ARGH. MuseSquad is an independent tool and is not affiliated with Anthropic or the Muse service. Your Muse accounts remain yours; MuseSquad only keeps their sessions apart on your own device.

## More tools

Templates and developer tools are available on Gumroad: https://arghngrh.gumroad.com — affiliates earn 30% commission: https://arghngrh.gumroad.com/affiliates

