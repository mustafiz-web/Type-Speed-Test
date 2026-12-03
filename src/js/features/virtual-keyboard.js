/**
 * FlashType — Live Keyboard Visualizer Layout & Physical Key Mapping
 * Supports Compact (60% QWERTY + Modifiers/Arrows) and Full (with Function row) layouts.
 * Maps both physical KeyboardEvent.code and character values in O(1).
 */

import { engineConfig } from '../core/app-state.js';

const FUNCTION_ROW = [
    { code: 'Escape', label: 'ESC', short: 'ESC', cls: 'vk-key-fn' },
    { code: 'F1', label: 'F1', cls: 'vk-key-fn' },
    { code: 'F2', label: 'F2', cls: 'vk-key-fn' },
    { code: 'F3', label: 'F3', cls: 'vk-key-fn' },
    { code: 'F4', label: 'F4', cls: 'vk-key-fn' },
    { code: 'F5', label: 'F5', cls: 'vk-key-fn' },
    { code: 'F6', label: 'F6', cls: 'vk-key-fn' },
    { code: 'F7', label: 'F7', cls: 'vk-key-fn' },
    { code: 'F8', label: 'F8', cls: 'vk-key-fn' },
    { code: 'F9', label: 'F9', cls: 'vk-key-fn' },
    { code: 'F10', label: 'F10', cls: 'vk-key-fn' },
    { code: 'F11', label: 'F11', cls: 'vk-key-fn' },
    { code: 'F12', label: 'F12', cls: 'vk-key-fn' }
];

const CORE_ROWS = [
    [
        { code: 'Backquote', label: '`', key: '`' },
        { code: 'Digit1', label: '1', key: '1' },
        { code: 'Digit2', label: '2', key: '2' },
        { code: 'Digit3', label: '3', key: '3' },
        { code: 'Digit4', label: '4', key: '4' },
        { code: 'Digit5', label: '5', key: '5' },
        { code: 'Digit6', label: '6', key: '6' },
        { code: 'Digit7', label: '7', key: '7' },
        { code: 'Digit8', label: '8', key: '8' },
        { code: 'Digit9', label: '9', key: '9' },
        { code: 'Digit0', label: '0', key: '0' },
        { code: 'Minus', label: '-', key: '-' },
        { code: 'Equal', label: '=', key: '=' },
        { code: 'Backspace', label: 'BACKSPACE', short: '⌫', key: 'backspace', cls: 'vk-key-wide vk-key-w20' }
    ],
    [
        { code: 'Tab', label: 'TAB', short: '⇥', key: 'tab', cls: 'vk-key-wide vk-key-w15' },
        { code: 'KeyQ', label: 'Q', key: 'q' },
        { code: 'KeyW', label: 'W', key: 'w' },
        { code: 'KeyE', label: 'E', key: 'e' },
        { code: 'KeyR', label: 'R', key: 'r' },
        { code: 'KeyT', label: 'T', key: 't' },
        { code: 'KeyY', label: 'Y', key: 'y' },
        { code: 'KeyU', label: 'U', key: 'u' },
        { code: 'KeyI', label: 'I', key: 'i' },
        { code: 'KeyO', label: 'O', key: 'o' },
        { code: 'KeyP', label: 'P', key: 'p' },
        { code: 'BracketLeft', label: '[', key: '[' },
        { code: 'BracketRight', label: ']', key: ']' },
        { code: 'Backslash', label: '\\', key: '\\', cls: 'vk-key-w15' }
    ],
    [
        { code: 'CapsLock', label: 'CAPS', short: '⇪', key: 'caps', cls: 'vk-key-wide vk-key-w175' },
        { code: 'KeyA', label: 'A', key: 'a' },
        { code: 'KeyS', label: 'S', key: 's' },
        { code: 'KeyD', label: 'D', key: 'd' },
        { code: 'KeyF', label: 'F', key: 'f' },
        { code: 'KeyG', label: 'G', key: 'g' },
        { code: 'KeyH', label: 'H', key: 'h' },
        { code: 'KeyJ', label: 'J', key: 'j' },
        { code: 'KeyK', label: 'K', key: 'k' },
        { code: 'KeyL', label: 'L', key: 'l' },
        { code: 'Semicolon', label: ';', key: ';' },
        { code: 'Quote', label: "'", key: "'" },
        { code: 'Enter', label: 'ENTER', short: '↵', key: 'enter', cls: 'vk-key-wide vk-key-w225' }
    ],
    [
        { code: 'ShiftLeft', label: 'SHIFT', short: '⇧', key: 'shift', cls: 'vk-key-wide vk-key-w225' },
        { code: 'KeyZ', label: 'Z', key: 'z' },
        { code: 'KeyX', label: 'X', key: 'x' },
        { code: 'KeyC', label: 'C', key: 'c' },
        { code: 'KeyV', label: 'V', key: 'v' },
        { code: 'KeyB', label: 'B', key: 'b' },
        { code: 'KeyN', label: 'N', key: 'n' },
        { code: 'KeyM', label: 'M', key: 'm' },
        { code: 'Comma', label: ',', key: ',' },
        { code: 'Period', label: '.', key: '.' },
        { code: 'Slash', label: '/', key: '/' },
        { code: 'ShiftRight', label: 'SHIFT', short: '⇧', key: 'shift', cls: 'vk-key-wide vk-key-w225' }
    ],
    [
        { code: 'ControlLeft', label: 'CTRL', short: 'CTRL', cls: 'vk-key-wide vk-key-mod' },
        { code: 'AltLeft', label: 'ALT', short: 'ALT', cls: 'vk-key-wide vk-key-mod' },
        { code: 'Space', label: '', key: ' ', cls: 'vk-key-space' },
        { code: 'AltRight', label: 'ALT', short: 'ALT', cls: 'vk-key-wide vk-key-mod' },
        { code: 'ControlRight', label: 'CTRL', short: 'CTRL', cls: 'vk-key-wide vk-key-mod' },
        { code: 'ArrowLeft', label: '←', short: '←', cls: 'vk-key-arrow' },
        { code: 'ArrowUp', label: '↑', short: '↑', cls: 'vk-key-arrow' },
        { code: 'ArrowDown', label: '↓', short: '↓', cls: 'vk-key-arrow' },
        { code: 'ArrowRight', label: '→', short: '→', cls: 'vk-key-arrow' }
    ]
];

export const shiftedKeyMap = {
    '~': '`', '!': '1', '@': '2', '#': '3', '$': '4', '%': '5',
    '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', '_': '-',
    '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'",
    '<': ',', '>': '.', '?': '/'
};

// O(1) lookup maps: physical event.code -> element, character/key -> element
export const codeKeyMap = new Map();
export const virtualKeyMap = new Map();

export function renderVirtualKeyboard(container) {
    const vkElement = container || document.getElementById('virtualKeyboard');
    if (!vkElement) return;

    vkElement.innerHTML = '';
    codeKeyMap.clear();
    virtualKeyMap.clear();

    const rows = engineConfig.keyboardMode === 'full'
        ? [FUNCTION_ROW, ...CORE_ROWS]
        : CORE_ROWS;

    rows.forEach((row, rowIdx) => {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('vk-row');
        if (engineConfig.keyboardMode === 'full' && rowIdx === 0) {
            rowDiv.classList.add('vk-row-fn');
        }

        row.forEach(item => {
            const keyDiv = document.createElement('div');
            keyDiv.classList.add('vk-key');
            if (item.cls) {
                item.cls.split(' ').forEach(c => keyDiv.classList.add(c));
            }
            keyDiv.dataset.code = item.code;

            if (item.short && item.short !== item.label) {
                const fullSpan = document.createElement('span');
                fullSpan.className = 'vk-label-full';
                fullSpan.textContent = item.label;
                const shortSpan = document.createElement('span');
                shortSpan.className = 'vk-label-short';
                shortSpan.setAttribute('aria-hidden', 'true');
                shortSpan.textContent = item.short;
                keyDiv.appendChild(fullSpan);
                keyDiv.appendChild(shortSpan);
            } else {
                keyDiv.textContent = item.label;
            }

            codeKeyMap.set(item.code, keyDiv);

            if (item.key) {
                if (item.key.length === 1) {
                    virtualKeyMap.set(item.key.toLowerCase(), keyDiv);
                    virtualKeyMap.set(item.key.toUpperCase(), keyDiv);
                } else if (!virtualKeyMap.has(item.key)) {
                    virtualKeyMap.set(item.key, keyDiv);
                }
            }

            rowDiv.appendChild(keyDiv);
        });

        vkElement.appendChild(rowDiv);
    });

    // Register shifted punctuation marks to their base physical key
    for (const [shifted, base] of Object.entries(shiftedKeyMap)) {
        const baseEl = virtualKeyMap.get(base);
        if (baseEl) {
            virtualKeyMap.set(shifted, baseEl);
        }
    }
}
