/**
 * FlashType — Theme Manager
 */

import { engineConfig } from '../core/app-state.js';
import { safeGetStorage } from '../services/storage.js';
import { DOM, getFilteredHistory } from '../ui/rendering.js';
import { drawWpmChart, drawHistoryTrendChart } from '../features/analytics.js';
import { saveAllSettings } from './settings-manager.js';

export function setTheme(themeName, persist = true) {
    document.body.classList.remove('light-theme', 'dark-theme', 'oled-theme');
    
    if (themeName === 'light') {
        document.body.classList.add('light-theme');
    } else if (themeName === 'oled') {
        document.body.classList.add('oled-theme');
    } else {
        document.body.classList.add('dark-theme');
        themeName = 'dark';
    }
    
    engineConfig.theme = themeName;
    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) {
        metaTheme.setAttribute('content', themeName === 'light' ? '#f6f6f3' : themeName === 'oled' ? '#000000' : '#0b0c10');
    }
    if (persist) {
        saveAllSettings();
    }
    
    if (DOM.setDarkThemeBtn) DOM.setDarkThemeBtn.classList.toggle('active', themeName === 'dark');
    if (DOM.setLightThemeBtn) DOM.setLightThemeBtn.classList.toggle('active', themeName === 'light');
    if (DOM.setOledThemeBtn) DOM.setOledThemeBtn.classList.toggle('active', themeName === 'oled');
    
    requestAnimationFrame(() => {
        drawWpmChart();
        drawHistoryTrendChart(getFilteredHistory());
    });
}

export function toggleTheme() {
    const current = engineConfig.theme;
    if (current === 'dark') setTheme('light');
    else if (current === 'light') setTheme('oled');
    else setTheme('dark');
}

export function loadTheme() {
    const saved = safeGetStorage('theme', 'dark');
    setTheme(typeof saved === 'string' ? saved : 'dark', false);
}
