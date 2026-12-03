# FlashType ⚡

> **Type at the Speed of Thought.**  
> Modern Apple-inspired Liquid Glass Typing Speed Test & Precision Performance Analytics Platform.

---

## 🚀 Overview

**FlashType** is a high-performance, modular typing platform built with Vanilla JavaScript (ES Modules), modern CSS3 with Liquid Glass aesthetics, HTML5 Canvas API, and Web Audio API.

### Key Highlights
- **Engine Modes**: Time Mode (15s, 30s, 60s, 120s, Custom), Words Mode (10, 25, 50, 100, Custom), Quote Mode (Short, Medium, Long), and Custom Practice Text.
- **Analytics & Visuals**: Real-time WPM Canvas area graph, live Net WPM, Raw WPM, Accuracy %, Consistency rating, and keystroke heatmap.
- **Virtual Keyboard**: Live responsive keypress highlighter with mistyped key frequency heatmap.
- **Audio Feedback**: Web Audio API oscillator synthesis (800Hz sine for correct keystrokes, 200Hz sawtooth for errors, and C5-E5-G5 completion chimes).
- **Privacy & Storage**: 100% private, client-side LocalStorage for personal test records, history table, and local top 10 leaderboard.
- **Exporting**: Instant CSV, JSON, and Web Share API exports.
- **Liquid Glass UI**: Multi-theme architecture featuring Dark Glass, Light Glass, and Midnight AMOLED themes with WCAG AA compliant contrast.

---

## 🛠️ Architecture

```
FlashType/
├── index.html
├── package.json
├── vite.config.js
├── README.md
│
├── public/
│   ├── sounds/
│   │   ├── typewriter/
│   │   ├── mechanical-blue/
│   │   ├── mechanical-red/
│   │   ├── mechanical-brown/
│   │   ├── laptop/
│   │   └── soft/
│   ├── icons/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── manifest.json
│
├── assets/
│   └── branding/
│       ├── flashtype-icon.svg
│       ├── flashtype-logo-compact.svg
│       ├── flashtype-logo-monochrome.svg
│       ├── flashtype-logo-primary.svg
│       └── flashtype-logo-primary-light.svg
│
└── src/
    ├── js/
    │   ├── main.js
    │   ├── core/
    │   │   ├── app-state.js
    │   │   ├── typing-engine.js
    │   │   ├── timer.js
    │   │   ├── metrics.js
    │   │   └── text-generator.js
    │   ├── features/
    │   │   ├── sound-engine.js
    │   │   ├── keyboard-visualizer.js
    │   │   ├── virtual-keyboard.js
    │   │   ├── analytics.js
    │   │   ├── practice.js
    │   │   ├── focus-mode.js
    │   │   └── leaderboard.js
    │   ├── services/
    │   │   ├── storage.js
    │   │   ├── export-service.js
    │   │   └── backup-service.js
    │   ├── settings/
    │   │   ├── settings-manager.js
    │   │   ├── theme-manager.js
    │   │   └── accessibility.js
    │   └── ui/
    │       ├── navigation.js
    │       ├── modals.js
    │       ├── notifications.js
    │       ├── rendering.js
    │       └── event-bindings.js
    │
    └── css/
        ├── base.css
        ├── variables.css
        ├── typography.css
        ├── layout.css
        ├── components.css
        ├── typing-workspace.css
        ├── keyboard.css
        ├── analytics.css
        ├── settings.css
        ├── themes.css
        ├── responsive.css
        └── animations.css
```

---

## 💻 Development & Build

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Commands

```bash
# Install dependencies
npm install

# Start local development server (with HMR)
npm run dev

# Create production build
npm run build

# Preview production build locally
npm run preview
```

---

## 🛡️ License
MIT License. Crafted with precision for high-speed typing enthusiasts.
