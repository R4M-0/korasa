<div align="center">

<img src="public/logo.png" alt="Korasa" width="128" />

# Korasa

**Your notebook, on paper that never runs out.**

A local-first workspace for your courses and projects.<br />
Write, sketch, diagram and paste screenshots on real A4 pages — and keep every note on your own computer.

<br />

[![Website](https://img.shields.io/badge/website-korasa.vercel.app-0b1d3f?style=for-the-badge)](https://korasa.vercel.app)
[![Download](https://img.shields.io/badge/download-Windows%20·%20macOS%20·%20Linux-2f4fb0?style=for-the-badge)](https://korasa.vercel.app/#download)

![Local-first](https://img.shields.io/badge/local--first-no%20account%2C%20no%20cloud-15803d?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs)
![Electron](https://img.shields.io/badge/Electron-42-47848f?style=flat-square&logo=electron&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Prisma%207-003b57?style=flat-square&logo=sqlite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)

[**Website**](https://korasa.vercel.app) · [**Download**](https://korasa.vercel.app/#download) · [Features](#-features) · [Development](#-development) · [Architecture](#-architecture)

<br />

<img src="landing/assets/editor.webp" alt="The Korasa editor: an A4 page with notes and a binary tree diagram" width="900" />

</div>

<br />

## 🆕 What's new in 0.2

- **Mouse or stylus?** Tell Korasa what you write with and it tunes the canvas to match. New users are asked in the welcome tour; everyone can switch in Settings. Mouse lines are steadied. Stylus mode adds pressure curves, palm rejection, erasing with the pen's button, finger panning and larger controls.
- **Eight themes**, each in light and dark, plus accent colours, paper tints and desk patterns.
- **Your defaults**: choose where the toolbar sits and which paper, font and pen you start with.
- **Updates come to you.** Korasa tells you when a new version is out, and installs it for you on Windows and the Linux AppImage.
- **Fixed**: text typed just before clicking away or closing the window is now saved.

Everything is in **Settings** (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>,</kbd>).

<div align="center">
<img src="landing/assets/themes.webp" alt="The eight Korasa themes, each shown half in light and half in dark mode" width="900" />
<br /><br />
<img src="landing/assets/stylus.webp" alt="Handwritten physics notes in stylus mode, with larger tools" width="440" />
&nbsp;
<img src="landing/assets/settings.webp" alt="The Settings window, open on Appearance" width="440" />
</div>

## ✨ Features

<table>
<tr>
<td width="33%" valign="top">

### 📄 Real A4 pages
Plain, ruled, graph, dotted or bordered paper, portrait or landscape. Stack pages, lay them out freely on the desk, or focus on one sheet.

</td>
<td width="33%" valign="top">

### ✍️ Write anywhere
Click on the paper and type. Headings, lists, code, colours, highlights and sticky notes — real, selectable text edited in place.

</td>
<td width="33%" valign="top">

### 🔗 Diagrams that stay connected
Rectangles, ellipses, diamonds, lines and arrows. Connect two shapes and the arrow follows them. Group, align, rotate, layer.

</td>
</tr>
<tr>
<td valign="top">

### 🖊️ Ink & highlighter
A freehand pen, a highlighter and an eraser, tuned for a mouse or a stylus. Hold <kbd>Shift</kbd> for a straight stroke.

</td>
<td valign="top">

### 🖼️ Paste screenshots
<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>V</kbd> a screenshot or drop images onto the page. Resize, rotate and caption them.

</td>
<td valign="top">

### 📤 Crisp exports
A4 PDFs with vector text and shapes (mixed orientations included), PNG pages, and portable project files.

</td>
</tr>
<tr>
<td valign="top">

### 🗂️ Organised like you study
Courses, nested folders and projects, with drag-and-drop, favourites, recents and a trash you can restore from.

</td>
<td valign="top">

### 🔎 Find anything
<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> searches names and the text inside every page, and jumps or creates in a keystroke.

</td>
<td valign="top">

### 💾 Never lose work
Autosaves as you type, recovers unsaved edits after a crash, and full undo/redo.

</td>
</tr>
<tr>
<td valign="top">

### 🖱️ Mouse or stylus
Steadier lines and optional wheel zoom for a mouse. Pressure, palm rejection, pen buttons and larger controls for a stylus.

</td>
<td valign="top">

### 🎨 Make it yours
Eight themes in light and dark, accent colours, paper tints, toolbar position and default paper, font and pen.

</td>
<td valign="top">

### 🔔 Easy updates
Korasa tells you when there's a new version. Your notes and settings stay as they are.

</td>
</tr>
</table>

<div align="center">
<img src="landing/assets/diagram.webp" alt="A network diagram with connectors on an A4 page" width="440" />
&nbsp;
<img src="landing/assets/dashboard-dark.webp" alt="The Korasa home screen in dark mode" width="440" />
</div>

## 🔒 Local-first, for real

Korasa runs entirely on your machine. There's **no account, no server to trust and no telemetry** — it works offline, always.

The desktop app asks GitHub for the latest version number when it opens, so it can tell you about updates. Nothing about you or your notes is sent, and you can turn it off in **Settings → Updates**.

| | Where your notes live |
| --- | --- |
| 🪟 Windows | `%APPDATA%\Korasa\data` |
| 🍎 macOS | `~/Library/Application Support/Korasa/data` |
| 🐧 Linux | `~/.config/Korasa/data` |

That folder holds a SQLite database and your images — back it up like any other folder. Uninstalling the app leaves it untouched, and any project can be exported as a single `.korasa.json` file to move it elsewhere.

## ⬇️ Download

Get the latest version from **[korasa.vercel.app](https://korasa.vercel.app/#download)** or the [releases page](https://github.com/R4M-0/korasa/releases/latest).

| Platform | File |
| --- | --- |
| Windows 10/11 | `Korasa-windows-x64-setup.exe` |
| macOS (Apple silicon / Intel) | `Korasa-mac-arm64.dmg` / `Korasa-mac-x64.dmg` |
| Linux | `Korasa-linux-x86_64.AppImage` or `Korasa-linux-amd64.deb` |

> [!NOTE]
> The builds aren't code-signed yet. On **Windows**, choose *More info → Run anyway*. On **macOS**, open *System Settings → Privacy & Security* and click *Open Anyway* on first launch. On **Linux**, `chmod +x` the AppImage, or install the `.deb` with `sudo apt install ./Korasa-linux-amd64.deb`.

The first launch opens an empty workspace with a short, skippable tour. Replay it any time from the workspace menu.

### Updating

**From 0.1**: download the new version once and install it over the old one. Your notes stay where they are.

**From 0.2 on**, Korasa offers new versions itself. On Windows and the Linux AppImage, click *Update* and it installs when you restart or close the app. On macOS and with the `.deb`, the notice takes you to the download page.

## ⌨️ Shortcuts

| Action | Keys | | Action | Keys |
| --- | --- | --- | --- | --- |
| Select / Pan | <kbd>V</kbd> / <kbd>H</kbd> or <kbd>Space</kbd> | | Undo / Redo | <kbd>Ctrl</kbd> <kbd>Z</kbd> / <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>Z</kbd> |
| Text | <kbd>T</kbd> | | Duplicate | <kbd>Ctrl</kbd> <kbd>D</kbd> |
| Pen / Highlighter / Eraser | <kbd>P</kbd> / <kbd>M</kbd> / <kbd>E</kbd> | | Group / Ungroup | <kbd>Ctrl</kbd> <kbd>G</kbd> / <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>G</kbd> |
| Rectangle / Ellipse / Diamond | <kbd>R</kbd> / <kbd>O</kbd> / <kbd>D</kbd> | | Zoom | <kbd>Ctrl</kbd> + scroll |
| Arrow / Line | <kbd>A</kbd> / <kbd>L</kbd> | | Fit all pages / page | <kbd>Shift</kbd> <kbd>1</kbd> / <kbd>Shift</kbd> <kbd>2</kbd> |
| Insert image | <kbd>I</kbd> | | Command menu | <kbd>Ctrl</kbd> <kbd>K</kbd> |
| Straight stroke | Hold <kbd>Shift</kbd> while drawing | | Settings | <kbd>Ctrl</kbd> <kbd>,</kbd> |

Press <kbd>?</kbd> in the editor for the full list. On macOS, use <kbd>⌘</kbd> instead of <kbd>Ctrl</kbd>.

## 🛠 Development

Requires **Node.js 24+**.

```bash
git clone git@github.com:R4M-0/korasa.git
cd korasa
npm install          # also generates the Prisma client
npm run dev          # applies migrations → http://localhost:3000
```

Want something to play with? `npm run db:seed` fills an empty workspace with sample courses and notes.

| Script | What it does |
| --- | --- |
| `npm run dev` | Migrate the local database and start the dev server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` · `npm run typecheck` | ESLint · TypeScript |
| `npm run db:migrate` | Create a migration after editing `prisma/schema.prisma` |
| `npm run db:seed` | Add sample courses and notes to an empty workspace |
| `npm run db:studio` | Browse the database |
| `npm run desktop:dist -- --linux` | Build desktop installers (`--win`, `--mac`; output in `dist-desktop/`) |

During development, data lives in `./data/`. Set `KORASA_DATA_DIR` to put it elsewhere.

### 🚀 Releasing

Push a version tag — GitHub Actions builds every installer on native runners and attaches them to a **draft** release:

```bash
git tag -a v0.2.0 -m "Korasa 0.2.0" && git push origin v0.2.0
```

Try the installers from the draft, then publish it. The website's download buttons always point at the latest published release.

Publishing is also what delivers the update: installed copies (0.2.0 and later) offer it the next time they open. Windows and the AppImage update themselves; macOS and `.deb` users are sent to the download page, because macOS only lets signed apps update themselves and a `.deb` needs the system's package manager. Keep the `latest*.yml` and `.blockmap` files on the release, since the updater reads them.

### 🌐 Website

`landing/` is a static site with no build step, deployed to **[korasa.vercel.app](https://korasa.vercel.app)**. Its download buttons detect the visitor's OS and link to the latest GitHub release.

## 🧱 Architecture

```mermaid
flowchart LR
  subgraph Desktop["Electron shell"]
    W["App window<br/>(sandboxed)"]
    M["Main process<br/>PDF export · file dialogs · updates"]
  end
  subgraph Server["Bundled Next.js server · 127.0.0.1 only"]
    UI["App Router UI<br/>React 19 · Tiptap · Zustand"]
    API["Route handlers<br/>Zod-validated"]
  end
  DB[("SQLite<br/>Prisma 7")]
  FS[("Image<br/>attachments")]

  W -- "per-launch token" --> UI
  W <-- "preload bridge" --> M
  UI --> API --> DB
  API --> FS
```

<details>
<summary><b>The canvas engine</b></summary>

<br />

Excalidraw, tldraw and Konva were evaluated, but none hosts real rich-text documents inside fixed A4 sheets well (and Konva renders text to a bitmap). Korasa uses a small DOM + SVG engine instead: text is real HTML edited in place with Tiptap, shapes, arrows and ink are SVG, and images are `<img>` elements. Text stays selectable and crisp, and PDF export stays vector. Engine code lives in `src/components/editor/`; the stored format doesn't depend on it.

</details>

<details>
<summary><b>The scene format</b></summary>

<br />

Each page stores a versioned JSON scene (`version: 1`) of z-ordered objects in page units — 1 unit is 1 CSS px of A4 at 96 dpi (794 × 1123). Objects carry an id, type, position, size, rotation, opacity, group and lock state, plus type-specific fields such as rich text, connector bindings or freehand points. Images reference attachment ids; binaries live on disk, never in the JSON. Scenes are validated with Zod on write, and invalid objects are dropped individually on read.

</details>

<details>
<summary><b>Saving and recovery</b></summary>

<br />

Edits mark pages dirty and save after a 700 ms debounce. Each page tracks a local version, so a save that races a newer edit doesn't clear the dirty flag. Failed saves show *Save failed* and retry with backoff. Unsaved scenes are mirrored to local drafts keyed by server revision and flushed with `keepalive` requests on close; the desktop app also flushes before it stops its server. On reopen, a draft is re-applied only if the server hasn't moved on. Undo/redo keeps structurally shared page snapshots, one step per gesture or editing session.

</details>

<details>
<summary><b>The desktop app</b></summary>

<br />

Electron starts the bundled Next.js server (standalone output) in a utility process on `127.0.0.1`, guarded by a secret generated at each launch so other local programs and web pages can't reach it. SQL migrations run at startup against the database in the OS app-data folder. Pages run sandboxed with no Node access; a preload bridge exposes only two things: saving a PDF, which the main process renders with Electron's PDF engine, and checking for and installing updates (`desktop/app/updates.cjs`). Build details are in `scripts/build-desktop.mjs` and `desktop/`.

</details>

<details>
<summary><b>Project layout</b></summary>

<br />

```
src/
├─ app/(app)/              dashboard, courses, projects, editor (/p/[id]), trash…
├─ app/print/              A4 print route used for PDF export
├─ app/api/                route handlers
├─ components/editor/      canvas, pages, selection, text editing, toolbars, panels
├─ components/settings/    settings dialog and the mouse/stylus picker
├─ components/updates/     new-version notice
├─ components/tour/        first-run intro tours
├─ components/layout/      sidebar, command palette, dialogs
├─ lib/editor/             scene format, geometry, objects, clipboard, images
├─ lib/db/                 Prisma client, repository, attachments
├─ lib/export/             PDF, PNG and project-file export
└─ stores/                 Zustand stores: workspace, editor, settings, updates, UI, tours
desktop/                   Electron main process, preload and packaging config
landing/                   website (static, deployed to korasa.vercel.app)
prisma/                    schema and migrations
```

</details>

<br />

<div align="center">
<sub>Made for students and tinkerers. Your notes, your machine.</sub>
</div>
