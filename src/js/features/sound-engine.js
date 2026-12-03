/**
 * FlashType — Sample-Based Web Audio API Typing Sound Engine
 * Uses locally bundled CC0 recordings for Mechanical Brown and Membrane profiles,
 * with lazy per-profile preloading, soft limiting, natural variation, and acoustic fallbacks.
 */

import { engineConfig } from '../core/app-state.js';
import { saveAllSettings } from '../settings/settings-manager.js';

export const SOUND_PROFILES = {
    'typewriter': {
        id: 'typewriter',
        name: 'Classic Typewriter',
        hasRealSamples: false,
        description: 'Vintage mechanical strike, carriage movement, return clack, and end-of-line bell.'
    },
    'mechanical-blue': {
        id: 'mechanical-blue',
        name: 'Mechanical Blue',
        hasRealSamples: false,
        description: 'Crisp, clicky dual-stage tactile switch with sharp acoustic snap.'
    },
    'mechanical-brown': {
        id: 'mechanical-brown',
        name: 'Mechanical Brown',
        hasRealSamples: true,
        description: 'Real CC0 tactile mechanical switch recordings with soft bottom-out and release.'
    },
    'mechanical-red': {
        id: 'mechanical-red',
        name: 'Mechanical Red',
        hasRealSamples: false,
        description: 'Smooth linear switch with quiet bottom-out and minimal tactile click.'
    },
    'mechanical-black': {
        id: 'mechanical-black',
        name: 'Mechanical Black',
        hasRealSamples: false,
        description: 'Heavier linear switch with deeper, more substantial bottom-out.'
    },
    'laptop': {
        id: 'laptop',
        name: 'Laptop Keyboard',
        hasRealSamples: false,
        description: 'Low-profile, short-travel scissor-switch keystroke with rapid decay.'
    },
    'membrane': {
        id: 'membrane',
        name: 'Membrane Keyboard',
        hasRealSamples: true,
        description: 'Real CC0 Cherry KC 1000 office/membrane recordings with gentle, muted bottom-out.'
    },
    'soft': {
        id: 'soft',
        name: 'Soft Keyboard',
        hasRealSamples: false,
        description: 'Quiet, cushioned, non-fatiguing keystrokes for focused sessions.'
    },
    'silent': {
        id: 'silent',
        name: 'Silent Mode',
        hasRealSamples: false,
        description: 'All typing audio disabled with zero audio node allocation.'
    }
};

const SAMPLE_MANIFEST = {
    'mechanical-brown': {
        down: Array.from({ length: 12 }, (_, i) => `/sounds/mechanical-brown/down-${String(i + 1).padStart(2, '0')}.mp3`),
        up: ['/sounds/mechanical-brown/up-01.mp3'],
        backspace: ['/sounds/mechanical-brown/backspace-down-01.mp3'],
        enter: ['/sounds/mechanical-brown/enter-down-01.mp3'],
        space: ['/sounds/mechanical-brown/down-01.mp3', '/sounds/mechanical-brown/down-04.mp3']
    },
    'membrane': {
        down: Array.from({ length: 16 }, (_, i) => `/sounds/membrane/down-${String(i + 1).padStart(2, '0')}.wav`)
    }
};

let audioCtx = null;
let masterGain = null;
let compressor = null;
let sharedNoiseBuffer = null;

const decodedBuffers = new Map();   // url -> AudioBuffer
const loadingPromises = new Map();  // url -> Promise<AudioBuffer | null>
const lastSampleIndex = new Map();  // key -> last index (avoid immediate repeat)
let previewTimers = [];

function clamp01(val, fallback = 0.7) {
    const n = Number(val);
    if (Number.isNaN(n)) return fallback;
    return Math.max(0, Math.min(1, n));
}

function ensureAudioGraph() {
    try {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            audioCtx = new Ctx();

            compressor = audioCtx.createDynamicsCompressor();
            compressor.threshold.setValueAtTime(-14, audioCtx.currentTime);
            compressor.knee.setValueAtTime(16, audioCtx.currentTime);
            compressor.ratio.setValueAtTime(6, audioCtx.currentTime);
            compressor.attack.setValueAtTime(0.002, audioCtx.currentTime);
            compressor.release.setValueAtTime(0.08, audioCtx.currentTime);

            masterGain = audioCtx.createGain();
            masterGain.gain.setValueAtTime(clamp01(engineConfig.soundVolume, 0.7), audioCtx.currentTime);

            masterGain.connect(compressor);
            compressor.connect(audioCtx.destination);

            const sampleRate = audioCtx.sampleRate;
            const length = Math.floor(sampleRate * 0.16);
            sharedNoiseBuffer = audioCtx.createBuffer(1, length, sampleRate);
            const data = sharedNoiseBuffer.getChannelData(0);
            for (let i = 0; i < length; i++) {
                data[i] = Math.random() * 2 - 1;
            }
        }

        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    } catch {
        return null;
    }
}

async function loadSample(url) {
    if (decodedBuffers.has(url)) return decodedBuffers.get(url);
    if (loadingPromises.has(url)) return loadingPromises.get(url);

    const ctx = ensureAudioGraph();
    if (!ctx) return null;

    const p = fetch(url)
        .then(res => (res.ok ? res.arrayBuffer() : null))
        .then(buf => (buf ? ctx.decodeAudioData(buf) : null))
        .then(audioBuf => {
            if (audioBuf) decodedBuffers.set(url, audioBuf);
            loadingPromises.delete(url);
            return audioBuf;
        })
        .catch(() => {
            loadingPromises.delete(url);
            return null;
        });

    loadingPromises.set(url, p);
    return p;
}

export function preloadProfileSamples(profileId = engineConfig.soundProfile) {
    const manifest = SAMPLE_MANIFEST[profileId];
    if (!manifest) return;
    const urls = new Set([
        ...(manifest.down || []),
        ...(manifest.up || []),
        ...(manifest.backspace || []),
        ...(manifest.enter || []),
        ...(manifest.space || [])
    ]);
    urls.forEach(url => { loadSample(url); });
}

function pickRandomUrl(list, cacheKey) {
    if (!list || list.length === 0) return null;
    if (list.length === 1) return list[0];
    const prev = lastSampleIndex.get(cacheKey);
    let idx = Math.floor(Math.random() * list.length);
    if (idx === prev) {
        idx = (idx + 1) % list.length;
    }
    lastSampleIndex.set(cacheKey, idx);
    return list[idx];
}

function playDecodedBuffer(buffer, gainAmount = 1.0, rate = 1.0) {
    const ctx = ensureAudioGraph();
    if (!ctx || !buffer) return false;

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.setValueAtTime(rate, ctx.currentTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.01, gainAmount), ctx.currentTime);

    src.connect(g);
    g.connect(masterGain);

    src.onended = () => {
        try {
            src.disconnect();
            g.disconnect();
        } catch {}
    };

    src.start(ctx.currentTime);
    return true;
}

function isAudioActive(optionKey) {
    if (typeof document !== 'undefined' && document.hidden) return false;
    if (!engineConfig.soundEnabled) return false;
    if (engineConfig.soundProfile === 'silent') return false;
    if (optionKey && engineConfig.soundOptions && engineConfig.soundOptions[optionKey] === false) {
        return false;
    }
    return true;
}

function vary(base, ratio = 0.03) {
    if (!engineConfig.soundVariation) return base;
    return base * (1 + (Math.random() * 2 - 1) * ratio);
}

export function setMasterVolume(vol) {
    const clamped = clamp01(vol, 0.7);
    engineConfig.soundVolume = clamped;
    if (masterGain && audioCtx) {
        try {
            masterGain.gain.setTargetAtTime(clamped, audioCtx.currentTime, 0.015);
        } catch {
            masterGain.gain.value = clamped;
        }
    }
}

function triggerOsc(ctx, { type = 'triangle', freqStart = 200, freqEnd = 80, duration = 0.025, gain = 0.25, delay = 0 }) {
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), t);
    if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.001, gain), t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(t);
    osc.stop(t + duration + 0.005);
}

function triggerNoise(ctx, { filterType = 'bandpass', freq = 2000, q = 2.0, duration = 0.018, gain = 0.2, delay = 0 }) {
    if (!sharedNoiseBuffer) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = sharedNoiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, t);
    filter.Q.setValueAtTime(q, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.001, gain), t + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start(t, Math.random() * 0.04, duration + 0.005);
}

function playFallbackSynthesis(profile, variant = 'normal', eventGain = 1.0) {
    const ctx = ensureAudioGraph();
    if (!ctx) return;

    const isSpace = variant === 'space';
    const isBackspace = variant === 'backspace';
    const pitchScale = isSpace ? 0.74 : isBackspace ? 1.12 : 1.0;
    const gScale = eventGain;

    switch (profile) {
        case 'typewriter': {
            triggerNoise(ctx, { filterType: 'highpass', freq: vary(2900 * pitchScale, 0.04), q: 2.2, duration: isSpace ? 0.028 : 0.018, gain: vary(0.26 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'triangle', freqStart: vary(205 * pitchScale, 0.04), freqEnd: 74, duration: isSpace ? 0.045 : 0.032, gain: vary(0.30 * gScale, 0.06) });
            if (!isSpace) {
                triggerOsc(ctx, { type: 'sine', freqStart: vary(2150 * pitchScale, 0.03), freqEnd: 1750, duration: 0.015, gain: vary(0.055 * gScale, 0.06) });
            }
            break;
        }
        case 'mechanical-blue': {
            triggerNoise(ctx, { filterType: 'bandpass', freq: vary(4200 * pitchScale, 0.04), q: 3.0, duration: 0.012, gain: vary(0.26 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'square', freqStart: vary(2500 * pitchScale, 0.03), freqEnd: 880, duration: 0.011, gain: vary(0.11 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'triangle', freqStart: vary(170 * pitchScale, 0.03), freqEnd: 68, duration: isSpace ? 0.036 : 0.025, gain: vary(0.24 * gScale, 0.06), delay: 0.005 });
            break;
        }
        case 'mechanical-red': {
            triggerNoise(ctx, { filterType: 'bandpass', freq: vary(950 * pitchScale, 0.04), q: 1.4, duration: isSpace ? 0.022 : 0.014, gain: vary(0.15 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'sine', freqStart: vary(148 * pitchScale, 0.03), freqEnd: 60, duration: isSpace ? 0.034 : 0.024, gain: vary(0.28 * gScale, 0.06) });
            break;
        }
        case 'mechanical-black': {
            triggerNoise(ctx, { filterType: 'lowpass', freq: vary(820 * pitchScale, 0.04), q: 1.2, duration: isSpace ? 0.026 : 0.018, gain: vary(0.19 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'triangle', freqStart: vary(122 * pitchScale, 0.03), freqEnd: 48, duration: isSpace ? 0.042 : 0.030, gain: vary(0.34 * gScale, 0.06) });
            break;
        }
        case 'laptop': {
            triggerNoise(ctx, { filterType: 'bandpass', freq: vary(2300 * pitchScale, 0.04), q: 2.4, duration: 0.009, gain: vary(0.19 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'sine', freqStart: vary(295 * pitchScale, 0.03), freqEnd: 125, duration: 0.013, gain: vary(0.19 * gScale, 0.06) });
            break;
        }
        case 'soft': {
            triggerNoise(ctx, { filterType: 'lowpass', freq: vary(680 * pitchScale, 0.04), q: 0.8, duration: 0.015, gain: vary(0.11 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'sine', freqStart: vary(115 * pitchScale, 0.03), freqEnd: 54, duration: 0.020, gain: vary(0.16 * gScale, 0.06) });
            break;
        }
        default: {
            triggerNoise(ctx, { filterType: 'bandpass', freq: vary(1650 * pitchScale, 0.04), q: 2.0, duration: 0.014, gain: vary(0.17 * gScale, 0.06) });
            triggerOsc(ctx, { type: 'sine', freqStart: vary(155 * pitchScale, 0.03), freqEnd: 66, duration: isSpace ? 0.036 : 0.026, gain: vary(0.24 * gScale, 0.06), delay: 0.004 });
            break;
        }
    }
}

function playProfileEvent(profile, variant = 'normal', eventGain = 1.0) {
    const manifest = SAMPLE_MANIFEST[profile];
    if (manifest) {
        const pool = manifest[variant] || manifest.down;
        const url = pickRandomUrl(pool, `${profile}:${variant}`);
        if (url) {
            const buf = decodedBuffers.get(url);
            if (buf) {
                const rate = variant === 'space' ? vary(0.88, 0.02) : vary(1.0, 0.03);
                playDecodedBuffer(buf, vary(eventGain, 0.06), rate);
                return;
            }
            loadSample(url);
        }
    }
    playFallbackSynthesis(profile, variant, eventGain);
}

export function playCorrectSound() {
    if (!isAudioActive('keypress')) return;
    try {
        playProfileEvent(engineConfig.soundProfile, 'down', clamp01(engineConfig.keyPressVolume, 1.0));
    } catch {}
}

export function playSpaceSound() {
    if (!isAudioActive('spacebar')) return;
    try {
        playProfileEvent(engineConfig.soundProfile, 'space', clamp01(engineConfig.specialKeyVolume, 0.9));
    } catch {}
}

export function playBackspaceSound() {
    if (!isAudioActive('backspace')) return;
    try {
        playProfileEvent(engineConfig.soundProfile, 'backspace', clamp01(engineConfig.specialKeyVolume, 0.9));
    } catch {}
}

export function playEnterSound() {
    if (!isAudioActive('enter')) return;
    try {
        const spVol = clamp01(engineConfig.specialKeyVolume, 0.9);
        if (engineConfig.soundProfile === 'typewriter') {
            playProfileEvent('typewriter', 'space', spVol);
            const ctx = ensureAudioGraph();
            if (ctx) {
                triggerOsc(ctx, { type: 'sine', freqStart: 1318.5, freqEnd: 1318.5, duration: 0.16, gain: 0.14 * spVol, delay: 0.01 });
            }
        } else {
            playProfileEvent(engineConfig.soundProfile, 'enter', spVol);
        }
    } catch {}
}

export function playKeyReleaseSound() {
    if (!isAudioActive('release')) return;
    try {
        const relVol = clamp01(engineConfig.keyReleaseVolume, 0.55);
        const profile = engineConfig.soundProfile;
        if (profile === 'soft') return;

        const manifest = SAMPLE_MANIFEST[profile];
        if (manifest && manifest.up) {
            const url = pickRandomUrl(manifest.up, `${profile}:up`);
            const buf = url && decodedBuffers.get(url);
            if (buf) {
                playDecodedBuffer(buf, vary(relVol * 0.7, 0.06), vary(1.0, 0.03));
                return;
            }
        }

        const ctx = ensureAudioGraph();
        if (!ctx) return;
        const freq = profile === 'mechanical-blue' ? 3100 : profile === 'typewriter' ? 2400 : 1400;
        const gain = (profile === 'mechanical-blue' ? 0.08 : 0.05) * relVol;
        triggerNoise(ctx, { filterType: 'bandpass', freq: vary(freq, 0.05), q: 2.2, duration: 0.008, gain: vary(gain, 0.06) });
    } catch {}
}

export function playIncorrectSound() {
    if (!isAudioActive('error')) return;
    try {
        const ctx = ensureAudioGraph();
        if (!ctx) return;
        triggerOsc(ctx, { type: 'sawtooth', freqStart: vary(195, 0.03), freqEnd: 135, duration: 0.075, gain: 0.13 });
    } catch {}
}

export function playCompleteSound() {
    if (!isAudioActive('completion')) return;
    try {
        const ctx = ensureAudioGraph();
        if (!ctx) return;
        triggerOsc(ctx, { type: 'sine', freqStart: 523.25, freqEnd: 523.25, duration: 0.18, gain: 0.15, delay: 0 });
        triggerOsc(ctx, { type: 'sine', freqStart: 659.25, freqEnd: 659.25, duration: 0.18, gain: 0.15, delay: 0.09 });
        triggerOsc(ctx, { type: 'sine', freqStart: 783.99, freqEnd: 783.99, duration: 0.26, gain: 0.17, delay: 0.18 });
    } catch {}
}

export function stopPreview() {
    previewTimers.forEach(id => clearTimeout(id));
    previewTimers = [];
}

/**
 * Plays a representative multi-keystroke preview for the selected profile.
 * For Typewriter: 4 strikes + carriage return + bell.
 */
export function previewSoundProfile(profileId = engineConfig.soundProfile) {
    stopPreview();
    if (profileId === 'silent') return;

    preloadProfileSamples(profileId);
    const ctx = ensureAudioGraph();
    if (!ctx) return;

    const kpVol = clamp01(engineConfig.keyPressVolume, 1.0);
    const spVol = clamp01(engineConfig.specialKeyVolume, 0.9);

    if (profileId === 'typewriter') {
        const steps = [
            { ms: 0, fn: () => playProfileEvent('typewriter', 'down', kpVol) },
            { ms: 110, fn: () => playProfileEvent('typewriter', 'down', kpVol) },
            { ms: 215, fn: () => playProfileEvent('typewriter', 'down', kpVol) },
            { ms: 330, fn: () => playProfileEvent('typewriter', 'space', spVol) },
            { ms: 470, fn: () => {
                playProfileEvent('typewriter', 'space', spVol);
                triggerOsc(ctx, { type: 'sine', freqStart: 1318.5, freqEnd: 1318.5, duration: 0.18, gain: 0.16 * spVol, delay: 0.01 });
            }}
        ];
        steps.forEach(s => previewTimers.push(setTimeout(s.fn, s.ms)));
        return;
    }

    const steps = [
        { ms: 0, fn: () => playProfileEvent(profileId, 'down', kpVol) },
        { ms: 95, fn: () => playProfileEvent(profileId, 'down', kpVol) },
        { ms: 190, fn: () => playProfileEvent(profileId, 'down', kpVol) },
        { ms: 295, fn: () => playProfileEvent(profileId, 'down', kpVol) },
        { ms: 410, fn: () => playProfileEvent(profileId, 'space', spVol) }
    ];
    steps.forEach(s => previewTimers.push(setTimeout(s.fn, s.ms)));
}

export function saveSoundSettings() {
    saveAllSettings();
}

export function loadSoundSettings() {
    // Handled centrally by settings-manager.js loadAllSettings()
}

export function unlockAudio() {
    ensureAudioGraph();
    preloadProfileSamples(engineConfig.soundProfile);
    window.removeEventListener('keydown', unlockAudio);
    window.removeEventListener('mousedown', unlockAudio);
    window.removeEventListener('touchstart', unlockAudio);
}
