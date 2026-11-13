<div align="center">

<img src="assets/branding/flashtype-logo-primary.svg" alt="FlashType logo" width="420" />

# ⚡ FlashType

### Type at the Speed of Thought. Speed Meets Precision.

A fast, private, zero-dependency typing speed test with real-time analytics, a live keystroke heatmap, and a modern **liquid glass** interface.

<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Site-38bdf8?style=for-the-badge&logo=githubpages&logoColor=white)](https://mustafiz-web.github.io/Type-Speed-Test/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#-tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#-tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-tech-stack)
[![No Dependencies](https://img.shields.io/badge/Dependencies-None-a855f7?style=for-the-badge)](#-tech-stack)
[![Privacy](https://img.shields.io/badge/Data-100%25_Local-00f0ff?style=for-the-badge&logoColor=black)](#-privacy)

**[🚀 Try it live](https://mustafiz-web.github.io/Type-Speed-Test/)** · **[✨ Features](#-features)** · **[⚙️ How it works](#-how-metrics-are-calculated)** · **[💻 Run locally](#-getting-started)**

</div>

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [How Metrics Are Calculated](#-how-metrics-are-calculated)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Privacy](#-privacy)
- [Browser Support](#-browser-support)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 About

**FlashType** is a browser-based typing speed test built with plain HTML, CSS, and JavaScript. No frameworks, no build step, no backend. Open the page, click the text, and start typing.

It goes beyond a basic WPM counter. Every test produces a full performance report: net and raw speed, accuracy, consistency, a WPM-over-time graph, the keys you mistype most, and an on-screen keyboard that lights up as you type. Your history and high scores are saved on your own device.

---

## ✨ Features

### ⌨️ Four Test Modes

| Mode | Description | Options |
|------|-------------|---------|
| ⏱ **Time** | Type as much as you can before the clock runs out. Words keep generating as you go. | 15 / 30 / 60 / 120 sec, or custom (10–600 sec) |
| 📝 **Words** | Finish a fixed number of words as fast as you can. | 10 / 25 / 50 / 100 words, or custom (5–500) |
| 💬 **Quote** | Type a famous quote from the built-in collection. | All / Short / Medium / Long |
| ✏️ **Custom** | Paste or write your own practice text. | Any text you like |

### 🎚️ Test Customization

- **Three difficulty levels:** Easy (common short words), Medium (everyday vocabulary), Hard (long, complex words)
- **Punctuation toggle:** adds capitalization and marks like `, . ; ? ! -`
- **Numbers toggle:** mixes numbers into the word stream
- **Pause on focus loss:** the test pauses when you click away and resumes when you come back

### 📊 Real-Time Analytics

Live stats update while you type:

- **WPM**, **Raw WPM**, **Accuracy**, **Errors**, and a **countdown / elapsed timer**
- A progress bar showing how far through the test you are

### 🏁 Detailed Results Screen

After each test you get a full **Performance Analytics** report:

- **Net WPM**, **Raw WPM**, **Accuracy**, and **Consistency**
- **WPM & Error Dynamics graph:** a canvas chart plotting Net WPM, Raw WPM, and error markers second by second
- Test duration, correct / incorrect / extra characters, corrected errors, and uncorrected errors
- **Most Frequent Key Typos:** your five most mistyped keys with counts

### 🎹 Virtual Keyboard & Heatmap

- Optional on-screen keyboard that flashes green or red on each keystroke
- After a test, mistyped keys glow in four intensity levels so you can see your weak spots at a glance

### 🏆 Personal Records & Leaderboard

- **Personal Records:** peak speed, average speed, peak accuracy, and total tests completed
- **History table:** your 10 most recent tests (the last 50 are stored)
- **Local Top 10 Leaderboard:** filter by All / Easy / Medium / Hard
- **Export:** download a single result as **CSV** or **JSON**, or your whole history as CSV
- **Share:** native share sheet on supported devices, with a clipboard fallback elsewhere

### 🎨 Personalization

| Setting | Options |
|---------|---------|
| **Theme** | Dark Glass, Light Glass, AMOLED (saved between visits) |
| **Font family** | JetBrains Mono, Fira Code, Roboto Mono, System Mono |
| **Font size** | Small, Medium, Large, XL |
| **Caret style** | Line, Underline, Block, Off |
| **Sound feedback** | On / Off (Web Audio tones, no audio files) |

### 💎 Design

- Liquid glass UI with frosted cards, ambient glowing orbs, and floating particles that speed up as you type faster
- A smooth animated caret that glides between characters
- Responsive layout for desktop, tablet, and mobile
- Custom FlashType branding: logo set, favicon, and Apple touch icon

---

## 🧮 How Metrics Are Calculated

| Metric | Formula |
|--------|---------|
| **Raw WPM** | `(total keystrokes ÷ 5) ÷ minutes elapsed` |
| **Net WPM** | `Raw WPM − (uncorrected errors ÷ 5 ÷ minutes elapsed)` |
| **Accuracy** | `correct keystrokes ÷ total keystrokes × 100` |
| **Consistency** | `100 − coefficient of variation` of your per-second Net WPM samples (higher means steadier pace) |

A "word" is standardized as **5 characters**. Live WPM is held at 0 for the first half second so a single keystroke can't cause a fake speed spike.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Esc` | Restart the test (or close an open modal) |
| `Alt` + `K` | Toggle the virtual keyboard |
| Any key | Focus the typing area and start the test |

Pasting and the right-click menu are disabled in the typing box to keep results fair.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Markup** | HTML5 (semantic, with SEO, Open Graph, and Twitter Card meta tags) |
| **Styling** | Vanilla CSS3 (custom properties, `backdrop-filter` glass effects, animations) |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Graphs** | HTML5 `<canvas>` (hand-drawn, no chart library) |
| **Audio** | Web Audio API oscillators |
| **Storage** | `localStorage` |
| **Fonts** | Google Fonts: Plus Jakarta Sans, JetBrains Mono, Fira Code, Roboto Mono |
| **Hosting** | GitHub Pages |

**No npm, no bundler, no framework, no backend.**

---

## 📁 Project Structure

```
Type-Speed-Test/
├── index.html              # App markup, modals, and SEO meta tags
├── style.css               # Liquid glass design system, themes, responsive layout
├── script.js               # Typing engine, analytics, charts, storage, UI logic
├── favicon.ico             # Fallback favicon
├── favicon.svg             # Vector favicon
├── apple-touch-icon.png    # iOS home-screen icon
└── assets/
    └── branding/
        ├── flashtype-logo-primary.svg
        ├── flashtype-logo-primary-light.svg
        ├── flashtype-logo-compact.svg
        ├── flashtype-logo-monochrome.svg
        └── flashtype-icon.svg
```

---

## 🚀 Getting Started

Because FlashType is a static site, there is nothing to install.

### Option 1: Open directly

```bash
git clone https://github.com/mustafiz-web/Type-Speed-Test.git
cd Type-Speed-Test
```

Then double-click `index.html` to open it in your browser.

### Option 2: Run a local server

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Open **http://localhost:8000** in your browser.

---

## 🌐 Deployment

The site is hosted on **GitHub Pages**. To deploy your own copy:

1. Fork or push this repository to your GitHub account.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
5. After a minute, your site will be live at `https://<your-username>.github.io/Type-Speed-Test/`.

---

## 🔒 Privacy

FlashType is **100% client-side**.

- No accounts, no tracking, no analytics, no server
- Your history, records, and leaderboard are stored only in your browser's `localStorage`
- Use **Clear History** in the app at any time to wipe your saved data

| Key | Contents |
|-----|----------|
| `typingStatsHistory` | Your last 50 test results |
| `typingLeaderboard` | Your top 20 scores |
| `theme` | Your selected theme |

> The only external requests are the Google Fonts stylesheets.

---

## 🌍 Browser Support

Works in current versions of Chrome, Edge, Firefox, Safari, and Opera. Features that rely on newer APIs degrade gracefully:

- **Web Share API:** falls back to copying your result to the clipboard
- **Virtual keyboard:** intended for tablet and desktop screens

---

## 🗺 Roadmap

Ideas for future versions:

- [ ] Remember all settings (font, caret, sound, difficulty) between visits
- [ ] More languages and word lists
- [ ] More quotes
- [ ] Progress charts over time
- [ ] Installable PWA with offline support
- [ ] Optional online leaderboard

---

## 🤝 Contributing

Contributions, issues, and feature ideas are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-idea`
3. Commit your changes: `git commit -m "Add amazing idea"`
4. Push to your branch: `git push origin feature/amazing-idea`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**. Add a `LICENSE` file to the repository root to make it official.

---

<div align="center">

**⚡ FlashType: Type at the Speed of Thought.**

If you like the project, please consider giving it a ⭐

[**Try FlashType now →**](https://mustafiz-web.github.io/Type-Speed-Test/)

</div>
