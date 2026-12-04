<div align="center">

<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/branding/flashtype-logo-primary-light.svg">
  <img src="assets/branding/flashtype-logo-primary.svg" alt="FlashType" width="340">
</picture>

<br><br>

### ⚡ Type at the speed of thought.

**A modern, Liquid&nbsp;Glass typing speed test with precision analytics, structured practice lessons, and mechanical-keyboard sound — private, offline-ready, and installable.**

<br>

[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-tech-stack)
[![PWA](https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](#-installable--offline)
[![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](#-license)

![Dependencies](https://img.shields.io/badge/runtime_dependencies-0-38bdf8?style=flat-square)
![Tests](https://img.shields.io/badge/tests-node:test-a855f7?style=flat-square&logo=nodedotjs&logoColor=white)
![Privacy](https://img.shields.io/badge/data-100%25_local-10B981?style=flat-square)
![Themes](https://img.shields.io/badge/themes-Dark_·_Light_·_AMOLED-0f172a?style=flat-square)

[**Features**](#-features) ·
[**Quick Start**](#-quick-start) ·
[**Architecture**](#-architecture) ·
[**Customization**](#-customization) ·
[**Roadmap**](#-roadmap)

</div>

<br>

<!--
  📸 Add a screenshot or GIF here once you have one:
  <p align="center"><img src="docs/screenshot.png" alt="FlashType screenshot" width="860"></p>
-->

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Scripts](#-scripts)
- [Architecture](#-architecture)
- [Customization](#-customization)
- [Installable & Offline](#-installable--offline)
- [Privacy & Data](#-privacy--data)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Audio Credits](#-audio-credits)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Overview

**FlashType** is a high-performance, modular typing platform built with **vanilla JavaScript (ES Modules)**, modern **CSS3**, the **Canvas API**, and the **Web Audio API** — with **zero runtime dependencies**. Vite powers the dev server and production build.

It goes beyond a simple WPM counter: it tracks **Net WPM, Raw WPM, accuracy, and consistency**, visualizes your mistakes on a virtual keyboard, guides you through structured lessons, and stores everything locally in your browser.

<div align="center">

| ⚡ Fast | 🎯 Precise | 🔒 Private | 📴 Offline |
|:---:|:---:|:---:|:---:|
| Lightweight, no framework | Live WPM, accuracy & consistency | Data never leaves your device | Works without a connection |

</div>

---

## ✨ Features

### ⌨️ Typing Engine

| Mode | Options |
|---|---|
| ⏱️ **Time** | 15s · 30s · 60s · 120s · Custom |
| 📝 **Words** | 10 · 25 · 50 · 100 · Custom |
| 💬 **Quote** | Short · Medium · Long |
| ✍️ **Custom Text** | Practice with your own text |

- 🎚️ **Difficulty levels** — Easy, Medium, Hard
- 🔣 Optional **punctuation** and **numbers** in generated text
- 🧘 **Focus mode** hides distractions while you type
- ⏸️ **Pause on blur** and smooth **auto-scroll**
- 🖍️ Configurable **caret style** (line, underline, block, off) and error highlighting

### 📊 Analytics & Insights

- 📈 **Live and post-test metrics** — Net WPM, Raw WPM, Accuracy %, Consistency rating
- 🖼️ **Canvas-rendered WPM graph** drawn natively, no charting library
- 🔥 **Keystroke error analysis** with a mistyped-key heatmap
- 🗂️ **History table** with filters by range, mode, and difficulty
- 🆚 **Session comparison** against your prior results
- 🏆 **Local leaderboard** of your personal best runs

### 🎹 Virtual Keyboard

- Live key-press highlighting and **expected-key guidance**
- **Heatmap overlay** showing the keys you miss most
- Compact or full layout, in three sizes

### 🎓 Structured Practice

Eleven lesson categories from first keystrokes to advanced drills:

| Level | Categories |
|:---:|---|
| 🟢 **Beginner** | Beginner · Home Row · Top Row · Bottom Row |
| 🟡 **Intermediate** | Number Row · Punctuation · Common Words · Accuracy Training |
| 🔴 **Advanced** | Difficult Words · Speed Training |
| 🛠️ **Custom** | Your own practice text |

Practice modes: **Unlimited**, **Timed (60s)**, **Accuracy Focus**, **Weak-Key Drill** (adaptive exercises built from your most-missed keys), and **Custom**.  
All lesson and adaptive logic is deterministic and runs locally — **no external APIs**.

### 🔊 Sound Engine

Nine keyboard sound profiles, with natural variation and soft limiting:

`Typewriter` · `Mechanical Blue` · `Mechanical Brown` · `Mechanical Red` · `Mechanical Black` · `Laptop` · `Membrane` · `Soft` · `Silent`

- Bundled **CC0 recordings** for *Mechanical Brown* and *Membrane*; other profiles use acoustic synthesis fallbacks
- Per-event volume control — key press, release, special keys
- Toggle sounds for backspace, enter, spacebar, errors, and completion
- Lazy per-profile preloading and a live **sound preview**

### 🎨 Liquid Glass UI

- 🌙 **Dark Glass**, ☀️ **Light Glass**, and ⚫ **Midnight AMOLED** themes
- 🎨 Four accent colors — **Emerald, Blue, Amber, Rose**
- 🔤 Font choices — **JetBrains Mono, Fira Code, Roboto, System**, plus size, weight, and line-height controls
- ♿ **Reduced motion** and **decorative effects off** options for accessibility
- 📱 Fully responsive from phones to ultrawide screens

### 💾 Data & Export

- 📤 Export results as **CSV** or **JSON**, or your **entire history as CSV**
- 🔗 Share results with the **Web Share API** or copy to clipboard
- 🛟 **Full backup & restore** with a versioned schema, validation, preview, and merge/replace restore

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Language** | JavaScript (ES Modules), HTML5 |
| **Styling** | Modern CSS3 — custom properties, glassmorphism, 12 modular stylesheets |
| **Graphics** | HTML5 Canvas API |
| **Audio** | Web Audio API + bundled CC0 samples |
| **Storage** | Browser `localStorage` |
| **Offline** | Service Worker + Web App Manifest |
| **Build** | [Vite 6](https://vitejs.dev) with a custom PWA precache plugin |
| **Testing** | Node.js built-in test runner (`node:test`) |

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** v18 or newer
- **npm** v9 or newer

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/mustafizur-web/type-speed-test.git
cd type-speed-test

# 2. Install dependencies
npm install

# 3. Start the dev server (with HMR)
npm run dev
```

Then open **http://localhost:3000** and start typing. ⌨️

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server on port `3000` with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the unit test suite with Node's test runner |

---

## 🏗️ Architecture

FlashType is organized by responsibility: **core** logic is pure and DOM-free where possible, **features** add capabilities, **services** handle persistence and I/O, and **ui** wires everything to the page.

```text
FlashType/
├── index.html
├── package.json
├── vite.config.js            # Vite config + PWA precache plugin
│
├── assets/
│   └── branding/             # Logo variants (primary, light, compact, monochrome, icon)
│
├── public/
│   ├── manifest.json         # Web App Manifest
│   ├── sw.js                 # Service worker (precache manifest injected at build)
│   ├── icons/ · favicon.*    # App icons
│   └── sounds/               # Keyboard sound packs + ATTRIBUTION.md
│
├── src/
│   ├── js/
│   │   ├── main.js           # App entry point
│   │   ├── core/             # Engine fundamentals
│   │   │   ├── app-state.js          # Config & runtime state
│   │   │   ├── typing-engine.js      # Input handling & test lifecycle
│   │   │   ├── timer.js              # Timing
│   │   │   ├── metrics.js            # WPM, accuracy, consistency
│   │   │   └── text-generator.js     # Words, quotes, custom text
│   │   ├── features/         # Product features
│   │   │   ├── analytics.js · analytics-math.js
│   │   │   ├── practice.js · practice-curriculum.js
│   │   │   ├── sound-engine.js
│   │   │   ├── virtual-keyboard.js · keyboard-visualizer.js
│   │   │   ├── focus-mode.js
│   │   │   └── leaderboard.js
│   │   ├── services/         # Persistence & integrations
│   │   │   ├── storage.js
│   │   │   ├── backup-service.js · backup-schema.js
│   │   │   ├── export-service.js
│   │   │   └── pwa-manager.js
│   │   ├── settings/
│   │   │   ├── settings-manager.js
│   │   │   ├── theme-manager.js
│   │   │   └── accessibility.js
│   │   └── ui/               # Rendering & event wiring
│   │       ├── rendering.js · event-bindings.js
│   │       ├── navigation.js · modals.js · notifications.js
│   │
│   └── css/                  # Modular stylesheets
│       ├── variables.css · base.css · typography.css
│       ├── layout.css · components.css · typing-workspace.css
│       ├── keyboard.css · analytics.css · settings.css
│       └── themes.css · responsive.css · animations.css
│
└── tests/                    # node:test suites
```

---

## 🎛️ Customization

FlashType exposes its look and feel through the in-app **Settings** panel. Defaults live in [`src/js/core/app-state.js`](src/js/core/app-state.js).

| Category | Options |
|---|---|
| **Theme** | `dark` · `light` · `oled` |
| **Accent** | `emerald` · `blue` · `amber` · `rose` |
| **Typography** | Font family, size (`sm`–`xl`), weight, line height |
| **Caret** | `line` · `underline` · `block` · `off` |
| **Highlighting** | `all` · `errors` · `none` |
| **Keyboard** | Compact / full, `sm` · `md` · `lg` |
| **Animation** | `normal` · `subtle` · `none`, reduced motion |
| **Sound** | Profile, master / key-press / release / special-key volume |

Design tokens (colors, radii, spacing, transitions) are CSS custom properties in [`src/css/variables.css`](src/css/variables.css), so re-theming takes only a few edits.

---

## 📲 Installable & Offline

FlashType is a **Progressive Web App**:

- 📥 **Install** it to your desktop or home screen when your browser offers it
- 📴 **Works offline** — the build step injects a full precache manifest into the service worker
- 🔄 **Update banner** appears when a new version is ready

---

## 🔒 Privacy & Data

- No accounts, no tracking, no analytics, no network calls for your results
- History, leaderboard, settings, practice progress, and mistake profile are stored in your browser's `localStorage`
- Everything can be exported, backed up, and restored — or fully reset — from the app

---

## 🧪 Testing

```bash
npm test
```

The suite uses Node's built-in test runner and covers the logic-heavy modules:

| Suite | Covers |
|---|---|
| `metrics.test.js` | WPM, accuracy, consistency, input diffing |
| `analytics.test.js` | History stats, filtering, error analysis |
| `practice.test.js` | Curriculum & adaptive exercises |
| `settings.test.js` | Settings validation |
| `backup.test.js` | Backup schema, validation, merge/dedupe |
| `sound-engine.test.js` | Sound profile handling |

---

## 🌐 Deployment

`npm run build` outputs a static site to `dist/`, deployable to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, and more).

> [!NOTE]
> The manifest and service worker use root paths (`/`). If you host under a sub-path such as GitHub Pages' `/<repo>/`, set Vite's [`base`](https://vitejs.dev/config/shared-options.html#base) option and update `start_url` / `scope` in `public/manifest.json` to match.

---

## 🎧 Audio Credits

Bundled recordings in `public/sounds/` are **CC0-1.0 (Public Domain)** and served locally for offline playback.

| Pack | Author | Source |
|---|---|---|
| **Membrane** | `unicaegames` | [OpenGameArt — Keyboard Soundpack 1](https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes) |
| **Mechanical Brown** | `StavSounds` | [Freesound](https://freesound.org/people/StavSounds/) |

Both were curated via `zordhalo/clatterbox`. Full details are in [`public/sounds/ATTRIBUTION.md`](public/sounds/ATTRIBUTION.md).

---

## 🗺️ Roadmap

- [ ] Dedicated recordings for the Typewriter, Blue, Red, Black, Laptop, and Soft profiles
- [ ] More quote and word collections
- [ ] Additional keyboard layouts
- [ ] Achievements and streaks

---

## 🤝 Contributing

Contributions, issues, and feature ideas are welcome!

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feature/amazing-idea`
3. ✅ Run the tests: `npm test`
4. 💬 Commit your changes and open a pull request

---

## 📄 License

Released under the **MIT License**. Crafted with precision for high-speed typing enthusiasts.

<div align="center">

<br>

**If FlashType helps you type faster, consider leaving a ⭐**

Made with ❤️ by [**Mustafizur Rahman**](https://github.com/mustafizur-web)

</div>
