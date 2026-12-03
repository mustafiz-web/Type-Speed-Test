/**
 * FlashType — Centralized Personalization & Settings Manager
 * Schema-validated LocalStorage persistence, legacy migration, and immediate DOM application.
 */

import { engineConfig } from '../core/app-state.js';
import { DOM, updateCaret } from '../ui/rendering.js';
import { safeGetStorage, safeSetStorage } from '../services/storage.js';
import { renderVirtualKeyboard } from '../features/virtual-keyboard.js';
import {
    clearAllPressedKeys,
    updateExpectedKeyIndicator,
    applyKeyboardHeatmap
} from '../features/keyboard-visualizer.js';
import { SOUND_PROFILES, setMasterVolume } from '../features/sound-engine.js';
import { setTheme } from './theme-manager.js';

export const SETTINGS_STORAGE_KEY = 'flashTypeSettings';

export const DEFAULT_SETTINGS = {
    version: 2,
    theme: 'dark',
    accent: 'emerald',
    fontFamily: 'jetbrains',
    fontSize: 'md',
    lineHeight: 'normal',
    fontWeight: '400',
    caretStyle: 'line',
    typingHighlight: 'all',
    autoScroll: true,
    pauseOnBlur: true,
    focusDimming: true,
    soundEnabled: true,
    soundProfile: 'mechanical-brown',
    soundVolume: 0.7,
    keyPressVolume: 1.0,
    keyReleaseVolume: 0.55,
    specialKeyVolume: 0.9,
    soundVariation: true,
    soundOptions: {
        keypress: true,
        release: true,
        spacebar: true,
        backspace: true,
        enter: true,
        error: true,
        completion: true
    },
    showKeyboard: false,
    keyboardMode: 'compact',
    keyboardSize: 'md',
    keyboardHighlightExpected: true,
    animationIntensity: 'normal',
    reducedMotion: false,
    disableDecorativeEffects: false,
    defaultMode: 'time',
    defaultTimeLimit: 30,
    defaultDifficulty: 'medium'
};

const VALID_ENUMS = {
    theme: ['dark', 'light', 'oled'],
    accent: ['emerald', 'blue', 'amber', 'rose'],
    fontFamily: ['jetbrains', 'fira', 'roboto', 'system'],
    fontSize: ['sm', 'md', 'lg', 'xl'],
    lineHeight: ['compact', 'normal', 'relaxed'],
    fontWeight: ['400', '500', '600'],
    caretStyle: ['line', 'underline', 'block', 'off'],
    typingHighlight: ['all', 'errors', 'none'],
    keyboardMode: ['compact', 'full'],
    keyboardSize: ['sm', 'md', 'lg'],
    animationIntensity: ['normal', 'subtle', 'none'],
    defaultMode: ['time', 'words', 'quote', 'custom'],
    defaultTimeLimit: [15, 30, 60, 120],
    defaultDifficulty: ['easy', 'medium', 'hard']
};

export function validateSettings(raw) {
    const src = (raw && typeof raw === 'object') ? raw : {};
    const out = { ...DEFAULT_SETTINGS, soundOptions: { ...DEFAULT_SETTINGS.soundOptions } };

    for (const [key, allowed] of Object.entries(VALID_ENUMS)) {
        if (allowed.includes(src[key])) {
            out[key] = src[key];
        }
    }

    if (typeof src.soundProfile === 'string' && SOUND_PROFILES[src.soundProfile]) {
        out.soundProfile = src.soundProfile;
    }

    if (typeof src.soundVolume === 'number' && !Number.isNaN(src.soundVolume)) {
        out.soundVolume = Math.max(0, Math.min(1, src.soundVolume));
    }

    for (const volKey of ['keyPressVolume', 'keyReleaseVolume', 'specialKeyVolume']) {
        if (typeof src[volKey] === 'number' && !Number.isNaN(src[volKey])) {
            out[volKey] = Math.max(0, Math.min(1, src[volKey]));
        }
    }

    const boolKeys = [
        'autoScroll', 'pauseOnBlur', 'focusDimming', 'soundEnabled', 'soundVariation',
        'showKeyboard', 'keyboardHighlightExpected', 'reducedMotion', 'disableDecorativeEffects'
    ];
    for (const bk of boolKeys) {
        if (typeof src[bk] === 'boolean') {
            out[bk] = src[bk];
        }
    }

    if (src.soundOptions && typeof src.soundOptions === 'object') {
        for (const optKey of Object.keys(DEFAULT_SETTINGS.soundOptions)) {
            if (typeof src.soundOptions[optKey] === 'boolean') {
                out.soundOptions[optKey] = src.soundOptions[optKey];
            }
        }
    }

    return out;
}

function migrateLegacySettings() {
    const legacyTheme = safeGetStorage('theme', null);
    const legacySound = safeGetStorage('flashTypeSoundSettings', null);
    const legacyKeyboard = safeGetStorage('flashTypeKeyboardSettings', null);

    const merged = {};
    if (typeof legacyTheme === 'string') merged.theme = legacyTheme;
    if (legacySound && typeof legacySound === 'object') Object.assign(merged, legacySound);
    if (legacyKeyboard && typeof legacyKeyboard === 'object') Object.assign(merged, legacyKeyboard);

    return validateSettings(merged);
}

export function getPersistedSnapshot() {
    return {
        version: 2,
        theme: engineConfig.theme,
        accent: engineConfig.accent,
        fontFamily: engineConfig.fontFamily,
        fontSize: engineConfig.fontSize,
        lineHeight: engineConfig.lineHeight,
        fontWeight: engineConfig.fontWeight,
        caretStyle: engineConfig.caretStyle,
        typingHighlight: engineConfig.typingHighlight,
        autoScroll: engineConfig.autoScroll,
        pauseOnBlur: engineConfig.pauseOnBlur,
        focusDimming: engineConfig.focusDimming,
        soundEnabled: engineConfig.soundEnabled,
        soundProfile: engineConfig.soundProfile,
        soundVolume: engineConfig.soundVolume,
        keyPressVolume: engineConfig.keyPressVolume,
        keyReleaseVolume: engineConfig.keyReleaseVolume,
        specialKeyVolume: engineConfig.specialKeyVolume,
        soundVariation: engineConfig.soundVariation,
        soundOptions: { ...engineConfig.soundOptions },
        showKeyboard: engineConfig.showKeyboard,
        keyboardMode: engineConfig.keyboardMode,
        keyboardSize: engineConfig.keyboardSize,
        keyboardHighlightExpected: engineConfig.keyboardHighlightExpected,
        animationIntensity: engineConfig.animationIntensity,
        reducedMotion: engineConfig.reducedMotion,
        disableDecorativeEffects: engineConfig.disableDecorativeEffects,
        defaultMode: engineConfig.defaultMode,
        defaultTimeLimit: engineConfig.defaultTimeLimit,
        defaultDifficulty: engineConfig.defaultDifficulty
    };
}

export function saveAllSettings() {
    const snapshot = getPersistedSnapshot();
    safeSetStorage(SETTINGS_STORAGE_KEY, snapshot);
}

// Keep legacy helper aliases for compatibility
export const saveKeyboardSettings = saveAllSettings;

export function applyValidatedSettingsToConfig(validated) {
    Object.assign(engineConfig, validated);
    engineConfig.soundOptions = { ...validated.soundOptions };
    engineConfig.mode = validated.defaultMode;
    engineConfig.timeLimit = validated.defaultTimeLimit;
    engineConfig.difficulty = validated.defaultDifficulty;
}

export function loadAllSettings() {
    const stored = safeGetStorage(SETTINGS_STORAGE_KEY, null);
    const validated = stored ? validateSettings(stored) : migrateLegacySettings();
    applyValidatedSettingsToConfig(validated);
    if (!stored) {
        saveAllSettings();
    }
    applyAllSettings();
}

export function applyAllSettings() {
    setTheme(engineConfig.theme, false);
    setAccent(engineConfig.accent, false);
    setFontFamily(engineConfig.fontFamily, false);
    setFontSize(engineConfig.fontSize, false);
    setLineHeight(engineConfig.lineHeight, false);
    setFontWeight(engineConfig.fontWeight, false);
    setCaretStyle(engineConfig.caretStyle, false);
    setTypingHighlight(engineConfig.typingHighlight, false);
    setFocusDimming(engineConfig.focusDimming, false);
    setMasterVolume(engineConfig.soundVolume);
    setVirtualKeyboardVisible(engineConfig.showKeyboard, false);
    setKeyboardSize(engineConfig.keyboardSize, false);
    setAnimationIntensity(engineConfig.animationIntensity, false);
    setReducedMotion(engineConfig.reducedMotion, false);
    setDisableDecorativeEffects(engineConfig.disableDecorativeEffects, false);
    syncAllSettingsUI();
}

export function resetAllSettings() {
    const defaults = validateSettings(DEFAULT_SETTINGS);
    applyValidatedSettingsToConfig(defaults);
    saveAllSettings();
    renderVirtualKeyboard();
    applyAllSettings();
    syncMainConfigBarUI();
}

export function syncMainConfigBarUI() {
    if (DOM.modeBtns) {
        DOM.modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === engineConfig.mode));
    }
    if (DOM.difficultyBtns) {
        DOM.difficultyBtns.forEach(b => b.classList.toggle('active', b.dataset.level === engineConfig.difficulty));
    }
    if (DOM.timeOptions) {
        DOM.timeOptions.querySelectorAll('.sub-btn').forEach(b => {
            b.classList.toggle('active', Number(b.dataset.time) === engineConfig.timeLimit);
        });
    }
}

export function syncAllSettingsUI() {
    const toggleSwitch = (el, active, onText = 'On', offText = 'Off') => {
        if (!el) return;
        el.classList.toggle('active', active);
        el.setAttribute('aria-pressed', String(active));
        const label = el.querySelector('.switch-label');
        if (label) label.textContent = active ? onText : offText;
    };

    const syncGroup = (nodes, attr, val) => {
        if (!nodes) return;
        nodes.forEach(btn => btn.classList.toggle('active', btn.dataset[attr] === String(val)));
    };

    syncGroup(DOM.accentBtns, 'accent', engineConfig.accent);
    syncGroup(DOM.fontFamilyBtns, 'fontFamily', engineConfig.fontFamily);
    syncGroup(DOM.fontSizeBtns, 'font', engineConfig.fontSize);
    syncGroup(DOM.lineHeightBtns, 'lineHeight', engineConfig.lineHeight);
    syncGroup(DOM.fontWeightBtns, 'fontWeight', engineConfig.fontWeight);
    syncGroup(DOM.caretStyleBtns, 'caret', engineConfig.caretStyle);
    syncGroup(DOM.typingHighlightBtns, 'highlight', engineConfig.typingHighlight);
    syncGroup(DOM.keyboardModeBtns, 'kbMode', engineConfig.keyboardMode);
    syncGroup(DOM.keyboardSizeBtns, 'kbSize', engineConfig.keyboardSize);
    syncGroup(DOM.animationIntensityBtns, 'animIntensity', engineConfig.animationIntensity);
    syncGroup(DOM.defaultModeBtns, 'defaultMode', engineConfig.defaultMode);
    syncGroup(DOM.defaultTimeBtns, 'defaultTime', engineConfig.defaultTimeLimit);
    syncGroup(DOM.defaultDiffBtns, 'defaultDiff', engineConfig.defaultDifficulty);

    toggleSwitch(DOM.settingAutoScrollToggle, engineConfig.autoScroll);
    toggleSwitch(DOM.settingPauseOnBlurToggle, engineConfig.pauseOnBlur);
    toggleSwitch(DOM.settingFocusDimmingToggle, engineConfig.focusDimming);
    toggleSwitch(DOM.settingSoundToggle, engineConfig.soundEnabled, 'Sound On', 'Muted');
    toggleSwitch(DOM.settingKeyboardToggle, engineConfig.showKeyboard, 'Enabled', 'Disabled');
    toggleSwitch(DOM.settingKeyboardHighlightToggle, engineConfig.keyboardHighlightExpected);
    toggleSwitch(DOM.settingReducedMotionToggle, engineConfig.reducedMotion);
    toggleSwitch(DOM.settingDisableEffectsToggle, engineConfig.disableDecorativeEffects);

    if (DOM.soundProfileSelect) DOM.soundProfileSelect.value = engineConfig.soundProfile;
    if (DOM.soundProfileDesc && SOUND_PROFILES[engineConfig.soundProfile]) {
        DOM.soundProfileDesc.textContent = SOUND_PROFILES[engineConfig.soundProfile].description;
    }
    if (DOM.soundVolumeSlider) DOM.soundVolumeSlider.value = Math.round(engineConfig.soundVolume * 100);
    if (DOM.soundVolumeValue) DOM.soundVolumeValue.textContent = `${Math.round(engineConfig.soundVolume * 100)}%`;
    if (DOM.keyPressVolumeSlider) DOM.keyPressVolumeSlider.value = Math.round(engineConfig.keyPressVolume * 100);
    if (DOM.keyPressVolumeValue) DOM.keyPressVolumeValue.textContent = `${Math.round(engineConfig.keyPressVolume * 100)}%`;
    if (DOM.keyReleaseVolumeSlider) DOM.keyReleaseVolumeSlider.value = Math.round(engineConfig.keyReleaseVolume * 100);
    if (DOM.keyReleaseVolumeValue) DOM.keyReleaseVolumeValue.textContent = `${Math.round(engineConfig.keyReleaseVolume * 100)}%`;
    if (DOM.specialKeyVolumeSlider) DOM.specialKeyVolumeSlider.value = Math.round(engineConfig.specialKeyVolume * 100);
    if (DOM.specialKeyVolumeValue) DOM.specialKeyVolumeValue.textContent = `${Math.round(engineConfig.specialKeyVolume * 100)}%`;
    toggleSwitch(DOM.settingSoundVariationToggle, engineConfig.soundVariation);
    if (DOM.soundOptionBtns) {
        DOM.soundOptionBtns.forEach(btn => {
            btn.classList.toggle('active', Boolean(engineConfig.soundOptions[btn.dataset.soundOption]));
        });
    }
}

export function setAccent(accent, persist = true) {
    if (!VALID_ENUMS.accent.includes(accent)) return;
    engineConfig.accent = accent;
    document.body.dataset.accent = accent;
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setFontSize(size, persist = true) {
    if (!VALID_ENUMS.fontSize.includes(size)) return;
    engineConfig.fontSize = size;
    if (DOM.sentenceDisplay) {
        DOM.sentenceDisplay.classList.remove('font-size-sm', 'font-size-md', 'font-size-lg', 'font-size-xl');
        DOM.sentenceDisplay.classList.add(`font-size-${size}`);
    }
    syncAllSettingsUI();
    requestAnimationFrame(updateCaret);
    if (persist) saveAllSettings();
}

export function setFontFamily(font, persist = true) {
    if (!VALID_ENUMS.fontFamily.includes(font)) return;
    engineConfig.fontFamily = font;
    if (DOM.typingSurface) {
        DOM.typingSurface.classList.remove('font-family-jetbrains', 'font-family-fira', 'font-family-roboto', 'font-family-system');
        DOM.typingSurface.classList.add(`font-family-${font}`);
    }
    syncAllSettingsUI();
    requestAnimationFrame(updateCaret);
    if (persist) saveAllSettings();
}

export function setLineHeight(lh, persist = true) {
    if (!VALID_ENUMS.lineHeight.includes(lh)) return;
    engineConfig.lineHeight = lh;
    if (DOM.sentenceDisplay) {
        DOM.sentenceDisplay.classList.remove('line-height-compact', 'line-height-normal', 'line-height-relaxed');
        DOM.sentenceDisplay.classList.add(`line-height-${lh}`);
    }
    syncAllSettingsUI();
    requestAnimationFrame(updateCaret);
    if (persist) saveAllSettings();
}

export function setFontWeight(weight, persist = true) {
    if (!VALID_ENUMS.fontWeight.includes(String(weight))) return;
    engineConfig.fontWeight = String(weight);
    if (DOM.sentenceDisplay) {
        DOM.sentenceDisplay.style.fontWeight = engineConfig.fontWeight;
    }
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setCaretStyle(style, persist = true) {
    if (!VALID_ENUMS.caretStyle.includes(style)) return;
    engineConfig.caretStyle = style;
    if (DOM.liquidCaret) {
        DOM.liquidCaret.classList.remove('caret-line', 'caret-underline', 'caret-block', 'caret-off');
        DOM.liquidCaret.classList.add(`caret-${style}`);
    }
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setTypingHighlight(mode, persist = true) {
    if (!VALID_ENUMS.typingHighlight.includes(mode)) return;
    engineConfig.typingHighlight = mode;
    if (DOM.sentenceDisplay) {
        DOM.sentenceDisplay.dataset.highlight = mode;
    }
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setAutoScroll(enabled, persist = true) {
    engineConfig.autoScroll = Boolean(enabled);
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setPauseOnBlur(enabled, persist = true) {
    engineConfig.pauseOnBlur = Boolean(enabled);
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setFocusDimming(enabled, persist = true) {
    engineConfig.focusDimming = Boolean(enabled);
    document.body.classList.toggle('no-focus-dimming', !engineConfig.focusDimming);
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setVirtualKeyboardVisible(visible, persist = true) {
    engineConfig.showKeyboard = Boolean(visible);
    if (DOM.virtualKeyboardWrapper) {
        DOM.virtualKeyboardWrapper.style.display = engineConfig.showKeyboard ? 'block' : 'none';
    }
    syncAllSettingsUI();
    if (engineConfig.showKeyboard) {
        updateExpectedKeyIndicator();
        requestAnimationFrame(updateCaret);
    } else {
        clearAllPressedKeys();
    }
    if (persist) saveAllSettings();
}

export function setKeyboardMode(mode, persist = true) {
    if (!VALID_ENUMS.keyboardMode.includes(mode)) return;
    engineConfig.keyboardMode = mode;
    renderVirtualKeyboard();
    applyKeyboardHeatmap();
    updateExpectedKeyIndicator();
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setKeyboardSize(size, persist = true) {
    if (!VALID_ENUMS.keyboardSize.includes(size)) return;
    engineConfig.keyboardSize = size;
    if (DOM.virtualKeyboardWrapper) {
        DOM.virtualKeyboardWrapper.classList.remove('vk-size-sm', 'vk-size-md', 'vk-size-lg');
        DOM.virtualKeyboardWrapper.classList.add(`vk-size-${size}`);
    }
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setKeyboardHighlightExpected(enabled, persist = true) {
    engineConfig.keyboardHighlightExpected = Boolean(enabled);
    updateExpectedKeyIndicator();
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setAnimationIntensity(intensity, persist = true) {
    if (!VALID_ENUMS.animationIntensity.includes(intensity)) return;
    engineConfig.animationIntensity = intensity;
    document.body.classList.remove('anim-normal', 'anim-subtle', 'anim-none');
    document.body.classList.add(`anim-${intensity}`);
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setReducedMotion(enabled, persist = true) {
    engineConfig.reducedMotion = Boolean(enabled);
    const osReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.classList.toggle('reduced-motion', engineConfig.reducedMotion || osReduced);
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setDisableDecorativeEffects(disabled, persist = true) {
    engineConfig.disableDecorativeEffects = Boolean(disabled);
    document.body.classList.toggle('no-decorative-fx', engineConfig.disableDecorativeEffects);
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setDefaultMode(mode, persist = true) {
    if (!VALID_ENUMS.defaultMode.includes(mode)) return;
    engineConfig.defaultMode = mode;
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setDefaultTimeLimit(seconds, persist = true) {
    const num = Number(seconds);
    if (!VALID_ENUMS.defaultTimeLimit.includes(num)) return;
    engineConfig.defaultTimeLimit = num;
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}

export function setDefaultDifficulty(level, persist = true) {
    if (!VALID_ENUMS.defaultDifficulty.includes(level)) return;
    engineConfig.defaultDifficulty = level;
    syncAllSettingsUI();
    if (persist) saveAllSettings();
}
