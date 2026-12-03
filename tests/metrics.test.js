import test from 'node:test';
import assert from 'node:assert/strict';

import {
    formatTime,
    computeElapsedMs,
    computeMetrics,
    computeConsistency,
    diffInput,
    evaluateTypedText
} from '../src/js/core/metrics.js';
import { cleanCustomText, generateWords } from '../src/js/core/text-generator.js';

test('formatTime formats seconds into MM:SS and clamps negatives', () => {
    assert.equal(formatTime(0), '00:00');
    assert.equal(formatTime(30), '00:30');
    assert.equal(formatTime(65), '01:05');
    assert.equal(formatTime(120), '02:00');
    assert.equal(formatTime(-5), '00:00');
});

test('computeElapsedMs respects unstarted, active, paused, and finished states', () => {
    assert.equal(computeElapsedMs({ startTime: null }, 5000), 0);
    assert.equal(computeElapsedMs({ startTime: 1000, isPaused: false, isTestFinished: false }, 6000), 5000);
    // While paused, elapsed time freezes at pausedAt even as `now` advances
    assert.equal(computeElapsedMs({ startTime: 1000, isPaused: true, pausedAt: 4000, isTestFinished: false }, 99000), 3000);
    // When finished, elapsed time freezes at endTime
    assert.equal(computeElapsedMs({ startTime: 1000, isPaused: false, isTestFinished: true, endTime: 31000 }, 99000), 30000);
});

test('computeMetrics handles empty input and 0.5s stabilization', () => {
    const empty = computeMetrics({
        totalKeystrokes: 0,
        correctKeystrokes: 0,
        uncorrectedErrors: 0,
        elapsedMs: 10000,
        isTestFinished: false
    });
    assert.equal(empty.rawWpm, 0);
    assert.equal(empty.netWpm, 0);
    assert.equal(empty.accuracy, 100);

    const earlyLive = computeMetrics({
        totalKeystrokes: 5,
        correctKeystrokes: 5,
        uncorrectedErrors: 0,
        elapsedMs: 200,
        isTestFinished: false
    });
    assert.equal(earlyLive.rawWpm, 0);
    assert.equal(earlyLive.netWpm, 0);

    // Finished short test under 0.5s should still compute final metrics
    const earlyFinished = computeMetrics({
        totalKeystrokes: 5,
        correctKeystrokes: 5,
        uncorrectedErrors: 0,
        elapsedMs: 250,
        isTestFinished: true
    });
    assert.ok(earlyFinished.rawWpm > 0);
});

test('computeMetrics calculates Raw WPM, Net WPM, and Accuracy accurately', () => {
    // 300 keystrokes in 60 seconds (1 minute) = 60 Raw WPM
    // 10 uncorrected errors => penalty = (10 / 5) / 1 = 2 WPM => 58 Net WPM
    // 285 correct / 300 total = 95% accuracy
    const res = computeMetrics({
        totalKeystrokes: 300,
        correctKeystrokes: 285,
        uncorrectedErrors: 10,
        elapsedMs: 60000,
        isTestFinished: true
    });
    assert.equal(res.rawWpm, 60);
    assert.equal(res.netWpm, 58);
    assert.equal(res.accuracy, 95);

    // Net WPM should never drop below 0
    const highErrors = computeMetrics({
        totalKeystrokes: 10,
        correctKeystrokes: 0,
        uncorrectedErrors: 25,
        elapsedMs: 60000,
        isTestFinished: true
    });
    assert.equal(highErrors.netWpm, 0);
});

test('computeConsistency calculates CV-based consistency', () => {
    assert.equal(computeConsistency([]), 100);
    assert.equal(computeConsistency([{ netWpm: 50 }]), 100);
    assert.equal(computeConsistency([{ netWpm: 60 }, { netWpm: 60 }, { netWpm: 60 }]), 100);

    // Samples [40, 60] => mean=50, stdDev=10, CV=0.2 => consistency=80
    assert.equal(computeConsistency([{ netWpm: 40 }, { netWpm: 60 }]), 80);
});

test('diffInput handles normal typing, backspace, repeated chars, and replacements', () => {
    assert.deepEqual(diffInput('', 'a'), { startIndex: 0, removed: '', added: 'a' });
    assert.deepEqual(diffInput('abc', 'abcd'), { startIndex: 3, removed: '', added: 'd' });
    assert.deepEqual(diffInput('abcd', 'abc'), { startIndex: 3, removed: 'd', added: '' });
    assert.deepEqual(diffInput('aaa', 'aa'), { startIndex: 2, removed: 'a', added: '' });
    assert.deepEqual(diffInput('aa', 'aaa'), { startIndex: 2, removed: '', added: 'a' });
    assert.deepEqual(diffInput('abxd', 'abcd'), { startIndex: 2, removed: 'x', added: 'c' });
    assert.deepEqual(diffInput('hello', ''), { startIndex: 0, removed: 'hello', added: '' });
});

test('evaluateTypedText counts uncorrected, extra, and missed characters', () => {
    assert.deepEqual(evaluateTypedText('hello', 'hello'), {
        uncorrectedErrors: 0,
        extraChars: 0,
        missedCharacters: 0
    });
    assert.deepEqual(evaluateTypedText('hxllo', 'hello'), {
        uncorrectedErrors: 1,
        extraChars: 0,
        missedCharacters: 0
    });
    assert.deepEqual(evaluateTypedText('hel', 'hello'), {
        uncorrectedErrors: 0,
        extraChars: 0,
        missedCharacters: 2
    });
    assert.deepEqual(evaluateTypedText('helloxy', 'hello'), {
        uncorrectedErrors: 2,
        extraChars: 2,
        missedCharacters: 0
    });
});

test('text-generator normalizes custom text and generates requested word counts', () => {
    assert.equal(cleanCustomText('  “Hello”\n\tworld—test  '), '"Hello" world-test');
    const words = generateWords(25, 'medium', false, false).split(' ');
    assert.equal(words.length, 25);
});
