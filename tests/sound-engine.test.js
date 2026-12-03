import test from 'node:test';
import assert from 'node:assert/strict';
import { SOUND_PROFILES } from '../src/js/features/sound-engine.js';
import { DEFAULT_SETTINGS, validateSettings } from '../src/js/settings/settings-manager.js';

const expectedProfiles = [
    'typewriter',
    'mechanical-blue',
    'mechanical-brown',
    'mechanical-red',
    'mechanical-black',
    'laptop',
    'membrane',
    'soft',
    'silent'
];

test('SOUND_PROFILES defines all 9 required profiles with descriptions', () => {
    assert.equal(Object.keys(SOUND_PROFILES).length, 9);
    for (const id of expectedProfiles) {
        assert.ok(SOUND_PROFILES[id], `Missing profile: ${id}`);
        assert.equal(typeof SOUND_PROFILES[id].name, 'string');
        assert.equal(typeof SOUND_PROFILES[id].description, 'string');
        assert.equal(typeof SOUND_PROFILES[id].hasRealSamples, 'boolean');
    }
});

test('SOUND_PROFILES marks mechanical-brown and membrane as using real samples', () => {
    assert.equal(SOUND_PROFILES['mechanical-brown'].hasRealSamples, true);
    assert.equal(SOUND_PROFILES['membrane'].hasRealSamples, true);
    assert.equal(SOUND_PROFILES['silent'].hasRealSamples, false);
});

test('validateSettings includes and validates new sound volume and variation settings', () => {
    assert.equal(DEFAULT_SETTINGS.keyPressVolume, 1.0);
    assert.equal(DEFAULT_SETTINGS.keyReleaseVolume, 0.55);
    assert.equal(DEFAULT_SETTINGS.specialKeyVolume, 0.9);
    assert.equal(DEFAULT_SETTINGS.soundVariation, true);

    const validated = validateSettings({
        soundProfile: 'membrane',
        soundVolume: 1.5,
        keyPressVolume: -0.2,
        keyReleaseVolume: 0.4,
        specialKeyVolume: 0.85,
        soundVariation: false
    });

    assert.equal(validated.soundProfile, 'membrane');
    assert.equal(validated.soundVolume, 1);
    assert.equal(validated.keyPressVolume, 0);
    assert.equal(validated.keyReleaseVolume, 0.4);
    assert.equal(validated.specialKeyVolume, 0.85);
    assert.equal(validated.soundVariation, false);
});
