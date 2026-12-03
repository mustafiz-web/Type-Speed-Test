import test from 'node:test';
import assert from 'node:assert/strict';

import { DEFAULT_SETTINGS, validateSettings } from '../src/js/settings/settings-manager.js';

test('validateSettings returns defaults for null or corrupted input', () => {
    assert.deepEqual(validateSettings(null), DEFAULT_SETTINGS);
    assert.deepEqual(validateSettings('corrupted'), DEFAULT_SETTINGS);
});

test('validateSettings preserves valid settings and falls back for invalid enums/ranges', () => {
    const res = validateSettings({
        theme: 'oled',
        accent: 'blue',
        fontFamily: 'fira',
        fontSize: 'lg',
        lineHeight: 'relaxed',
        fontWeight: '600',
        caretStyle: 'block',
        typingHighlight: 'errors',
        autoScroll: false,
        pauseOnBlur: false,
        focusDimming: false,
        soundEnabled: false,
        soundProfile: 'typewriter',
        soundVolume: 1.5, // out of range -> clamp to 1
        soundOptions: { keypress: false, invalidKey: true },
        showKeyboard: true,
        keyboardMode: 'full',
        keyboardSize: 'lg',
        keyboardHighlightExpected: false,
        animationIntensity: 'subtle',
        reducedMotion: true,
        disableDecorativeEffects: true,
        defaultMode: 'words',
        defaultTimeLimit: 60,
        defaultDifficulty: 'hard'
    });

    assert.equal(res.theme, 'oled');
    assert.equal(res.accent, 'blue');
    assert.equal(res.soundVolume, 1);
    assert.equal(res.soundOptions.keypress, false);
    assert.equal(res.soundOptions.backspace, true);
    assert.equal('invalidKey' in res.soundOptions, false);
    assert.equal(res.defaultMode, 'words');
    assert.equal(res.defaultTimeLimit, 60);
    assert.equal(res.defaultDifficulty, 'hard');

    const invalid = validateSettings({
        theme: 'neon-pink',
        accent: 'purple',
        defaultTimeLimit: 999,
        soundProfile: 'unknown'
    });
    assert.equal(invalid.theme, DEFAULT_SETTINGS.theme);
    assert.equal(invalid.accent, DEFAULT_SETTINGS.accent);
    assert.equal(invalid.defaultTimeLimit, DEFAULT_SETTINGS.defaultTimeLimit);
    assert.equal(invalid.soundProfile, DEFAULT_SETTINGS.soundProfile);
});
