/**
 * FlashType — Live Keyboard Visualizer
 * Handles real-time physical keydown/keyup, simultaneous presses,
 * expected-key indicator, typing accuracy flashes, and error heatmaps.
 */

import { engineConfig, engineState } from '../core/app-state.js';
import { codeKeyMap, virtualKeyMap } from './virtual-keyboard.js';

const pressedKeys = new Map();
const flashTimeouts = new WeakMap();
let expectedKeyEls = [];

function resolveKeyElement(e) {
    if (e.code && e.code !== 'Unidentified') {
        const byCode = codeKeyMap.get(e.code);
        if (byCode) return byCode;
    }
    if (e.key) {
        return virtualKeyMap.get(e.key) || virtualKeyMap.get(e.key.toLowerCase()) || null;
    }
    return null;
}

export function handlePhysicalKeyDown(e) {
    if (!engineConfig.showKeyboard) return;
    const keyEl = resolveKeyElement(e);
    if (!keyEl) return;

    const id = (e.code && e.code !== 'Unidentified') ? e.code : e.key;
    if (!pressedKeys.has(id)) {
        pressedKeys.set(id, keyEl);
    }
    keyEl.classList.remove('key-released');
    keyEl.classList.add('key-pressed');
}

export function handlePhysicalKeyUp(e) {
    const id = (e.code && e.code !== 'Unidentified') ? e.code : e.key;
    const keyEl = pressedKeys.get(id) || resolveKeyElement(e);
    if (id) pressedKeys.delete(id);
    if (!keyEl) return;

    keyEl.classList.remove('key-pressed');
    if (engineConfig.showKeyboard) {
        keyEl.classList.add('key-released');
        setTimeout(() => keyEl.classList.remove('key-released'), 120);
    }
}

export function clearAllPressedKeys() {
    pressedKeys.forEach(el => {
        el.classList.remove('key-pressed', 'key-released');
    });
    pressedKeys.clear();
}

export function updateExpectedKeyIndicator() {
    expectedKeyEls.forEach(el => el.classList.remove('key-expected'));
    expectedKeyEls = [];

    if (!engineConfig.showKeyboard || !engineConfig.keyboardHighlightExpected || engineState.isTestFinished) {
        return;
    }

    const nextChar = engineState.targetText[engineState.currentCharIndex];
    if (nextChar === undefined) return;

    const keyEl = virtualKeyMap.get(nextChar);
    if (keyEl) {
        keyEl.classList.add('key-expected');
        expectedKeyEls.push(keyEl);
    }
}

export function flashVirtualKey(char, isCorrect, code = null) {
    if (!engineConfig.showKeyboard) return;

    const keyEl = (code && codeKeyMap.get(code)) || virtualKeyMap.get(char);
    if (!keyEl) return;

    const prevTimer = flashTimeouts.get(keyEl);
    if (prevTimer) clearTimeout(prevTimer);

    const cls = isCorrect ? 'key-correct' : 'key-incorrect';
    keyEl.classList.remove('key-correct', 'key-incorrect');
    void keyEl.offsetWidth;
    keyEl.classList.add(cls);

    const timer = setTimeout(() => {
        keyEl.classList.remove(cls);
        flashTimeouts.delete(keyEl);
    }, isCorrect ? 140 : 240);
    flashTimeouts.set(keyEl, timer);
}

export function applyKeyboardHeatmap(vkElement) {
    const keyboard = vkElement || document.getElementById('virtualKeyboard');
    if (!keyboard) return;

    keyboard.querySelectorAll('.vk-key').forEach(k => {
        k.classList.remove('heat-1', 'heat-2', 'heat-3', 'heat-4');
    });

    const mistakes = engineState.keyMistakes;
    const errorKeys = Object.keys(mistakes);
    if (errorKeys.length === 0) return;

    const maxErrors = Math.max(...Object.values(mistakes));

    errorKeys.forEach(char => {
        const count = mistakes[char];
        const keyEl = virtualKeyMap.get(char);
        if (!keyEl) return;

        const ratio = count / maxErrors;
        if (ratio > 0.75) keyEl.classList.add('heat-4');
        else if (ratio > 0.5) keyEl.classList.add('heat-3');
        else if (ratio > 0.25) keyEl.classList.add('heat-2');
        else keyEl.classList.add('heat-1');
    });
}
