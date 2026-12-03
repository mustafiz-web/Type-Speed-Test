/**
 * FlashType — Main Application Entry Point
 * Orchestrates modular architecture initialization
 */

import '../css/main.css';

import { engineConfig } from './core/app-state.js';
import { DOM, createParticles, updatePersonalRecordsUI, syncModeUI } from './ui/rendering.js';
import { renderVirtualKeyboard } from './features/virtual-keyboard.js';
import { setupEventListeners } from './ui/event-bindings.js';
import { displayLeaderboard } from './features/leaderboard.js';
import { initTest } from './core/typing-engine.js';
import { initAccessibility } from './settings/accessibility.js';
import { loadAllSettings, syncMainConfigBarUI } from './settings/settings-manager.js';
import { initPwa } from './services/pwa-manager.js';

function bootApp() {
    DOM.init();
    initAccessibility();
    loadAllSettings();
    renderVirtualKeyboard();
    syncMainConfigBarUI();
    syncModeUI(engineConfig.mode);
    createParticles();
    setupEventListeners();
    updatePersonalRecordsUI();
    displayLeaderboard();
    initTest();
    initPwa();
}

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootApp);
} else {
    bootApp();
}
