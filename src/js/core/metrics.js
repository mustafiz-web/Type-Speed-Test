/**
 * FlashType — Metrics & Calculation Engine
 * Implements pure, deterministic formulas for:
 * - Elapsed time (monotonic, pause-aware)
 * - Gross / Raw WPM = (Total Keystrokes / 5) / Elapsed Minutes
 * - Net WPM = max(0, Raw WPM - (Uncorrected Errors / 5) / Elapsed Minutes)
 * - Accuracy = (Correct Keystrokes / Total Keystrokes) * 100
 * - Typing Consistency = 100 * (1 - CV of positive Net WPM samples)
 * - Input diffing and character error evaluation
 */

import { engineState } from './app-state.js';

export function formatTime(totalSeconds) {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Computes monotonic elapsed milliseconds, respecting pause and completion states.
 */
export function computeElapsedMs(state, now = performance.now()) {
    if (!state || !state.startTime) return 0;
    let effectiveEnd = now;
    if (state.isTestFinished && state.endTime != null) {
        effectiveEnd = state.endTime;
    } else if (state.isPaused && state.pausedAt != null) {
        effectiveEnd = state.pausedAt;
    }
    return Math.max(0, effectiveEnd - state.startTime);
}

export function getElapsedMinutes() {
    const elapsedMs = computeElapsedMs(engineState);
    return Math.max(0.001, elapsedMs / 60000);
}

/**
 * Pure WPM & Accuracy calculation.
 */
export function computeMetrics({
    totalKeystrokes = 0,
    correctKeystrokes = 0,
    uncorrectedErrors = 0,
    elapsedMs = 0,
    isTestFinished = false
}) {
    const elapsedSeconds = Math.max(0, elapsedMs / 1000);
    const elapsedMinutes = Math.max(0.001, elapsedMs / 60000);

    // Stabilize live WPM during initial 0.5s to prevent instantaneous spikes on a single keystroke
    let rawWpm = 0;
    let netWpm = 0;

    if (elapsedSeconds >= 0.5 || isTestFinished) {
        const unroundedRaw = (totalKeystrokes / 5) / elapsedMinutes;
        const errorPenalty = (uncorrectedErrors / 5) / elapsedMinutes;
        rawWpm = Math.max(0, Math.round(unroundedRaw));
        netWpm = Math.max(0, Math.round(unroundedRaw - errorPenalty));
    }

    const accuracy = totalKeystrokes > 0
        ? Math.max(0, Math.min(100, Math.round((correctKeystrokes / totalKeystrokes) * 100)))
        : 100;

    return { rawWpm, netWpm, accuracy, elapsedMinutes, elapsedSeconds };
}

export function calculateMetrics() {
    const elapsedMs = computeElapsedMs(engineState);
    return computeMetrics({
        totalKeystrokes: engineState.totalKeystrokes,
        correctKeystrokes: engineState.correctKeystrokes,
        uncorrectedErrors: engineState.uncorrectedErrors,
        elapsedMs,
        isTestFinished: engineState.isTestFinished
    });
}

/**
 * Pure consistency calculation using Coefficient of Variation over positive Net WPM samples.
 */
export function computeConsistency(timeSeries = []) {
    const samples = timeSeries.map(s => s.netWpm).filter(w => w > 0);
    if (samples.length < 2) return 100;

    const mean = samples.reduce((acc, v) => acc + v, 0) / samples.length;
    if (mean === 0) return 100;

    const variance = samples.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / samples.length;
    const stdDev = Math.sqrt(variance);
    const coefficientOfVariation = stdDev / mean;

    return Math.max(0, Math.min(100, Math.round((1 - coefficientOfVariation) * 100)));
}

export function calculateConsistency() {
    return computeConsistency(engineState.timeSeries);
}

/**
 * Computes minimal diff between previous and next input strings.
 * Handles appends, single/multi-char backspaces, selection replacements, and IME commits.
 */
export function diffInput(prevStr = '', nextStr = '') {
    const prevLen = prevStr.length;
    const nextLen = nextStr.length;
    const minLen = Math.min(prevLen, nextLen);

    let prefixLen = 0;
    while (prefixLen < minLen && prevStr[prefixLen] === nextStr[prefixLen]) {
        prefixLen++;
    }

    let suffixLen = 0;
    while (
        suffixLen < minLen - prefixLen &&
        prevStr[prevLen - 1 - suffixLen] === nextStr[nextLen - 1 - suffixLen]
    ) {
        suffixLen++;
    }

    return {
        startIndex: prefixLen,
        removed: prevStr.slice(prefixLen, prevLen - suffixLen),
        added: nextStr.slice(prefixLen, nextLen - suffixLen)
    };
}

/**
 * Evaluates current typed text against target text in pure memory (O(N) string scan, 0 DOM reads).
 */
export function evaluateTypedText(typed = '', target = '') {
    let uncorrectedErrors = 0;
    let extraChars = 0;
    const len = typed.length;
    const targetLen = target.length;

    for (let i = 0; i < len; i++) {
        if (i >= targetLen) {
            uncorrectedErrors++;
            extraChars++;
        } else if (typed[i] !== target[i]) {
            uncorrectedErrors++;
        }
    }

    const missedCharacters = Math.max(0, targetLen - len);
    return { uncorrectedErrors, extraChars, missedCharacters };
}
