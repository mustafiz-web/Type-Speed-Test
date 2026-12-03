import test from 'node:test';
import assert from 'node:assert/strict';

import {
    parseAndValidateBackup,
    mergeHistoryArrays,
    mergeLeaderboardArrays,
    mergePracticeProgress
} from '../src/js/services/backup-schema.js';
import { safeSetStorage, safeGetStorage, saveTestRecord, clearAllHistory, STORAGE_KEYS } from '../src/js/services/storage.js';

test('parseAndValidateBackup validates valid full and settings-only backups', () => {
    const fullJson = JSON.stringify({
        app: 'FlashType',
        type: 'full',
        schemaVersion: 2,
        exportedAt: '2026-11-29T12:00:00.000Z',
        data: {
            typingStatsHistory: [{ id: 1, date: '11/29/2026', mode: 'time', difficulty: 'medium', netWpm: 75, accuracy: 96 }],
            typingLeaderboard: [{ id: 1, wpm: 75, accuracy: 96, difficulty: 'medium', mode: 'time', date: '11/29/2026' }],
            flashTypePracticeProgress: { completedLessons: { 'beg-1': { completed: true, bestWpm: 60 } }, totalSessions: 2 },
            flashTypeSettings: { theme: 'light', accent: 'blue' }
        }
    });

    const res = parseAndValidateBackup(fullJson);
    assert.equal(res.valid, true);
    assert.equal(res.type, 'full');
    assert.equal(res.preview.historyCount, 1);
    assert.equal(res.preview.leaderboardCount, 1);
    assert.equal(res.preview.practiceSessions, 2);
    assert.equal(res.preview.completedLessons, 1);
    assert.equal(res.preview.hasSettings, true);
    assert.equal(res.sanitized.flashTypeSettings.theme, 'light');

    const settingsJson = JSON.stringify({
        app: 'FlashType',
        type: 'settings',
        schemaVersion: 2,
        settings: { theme: 'oled' }
    });
    const sRes = parseAndValidateBackup(settingsJson);
    assert.equal(sRes.valid, true);
    assert.equal(sRes.type, 'settings');
});

test('parseAndValidateBackup rejects invalid JSON, unsupported versions, and malformed payloads', () => {
    assert.equal(parseAndValidateBackup('').valid, false);
    assert.equal(parseAndValidateBackup('{bad json').valid, false);
    assert.equal(parseAndValidateBackup('[]').valid, false);

    const wrongApp = JSON.stringify({ app: 'OtherApp', schemaVersion: 2, data: {} });
    assert.equal(parseAndValidateBackup(wrongApp).valid, false);

    const unsupportedVersion = JSON.stringify({ app: 'FlashType', schemaVersion: 99, data: {} });
    const vRes = parseAndValidateBackup(unsupportedVersion);
    assert.equal(vRes.valid, false);
    assert.match(vRes.error, /Unsupported backup schema version/);

    const missingData = JSON.stringify({ app: 'FlashType', schemaVersion: 2 });
    assert.equal(parseAndValidateBackup(missingData).valid, false);
});

test('mergeHistoryArrays and mergeLeaderboardArrays deduplicate and handle empty & large histories', () => {
    assert.deepEqual(mergeHistoryArrays([], []), []);

    const existing = [
        { id: 10, date: '11/29/2026', time: '10:00', mode: 'time', netWpm: 70, accuracy: 95 }
    ];
    const incomingWithDup = [
        { id: 10, date: '11/29/2026', time: '10:00', mode: 'time', netWpm: 70, accuracy: 95 },
        { id: 20, date: '11/29/2026', time: '10:05', mode: 'words', netWpm: 82, accuracy: 98 }
    ];

    const merged = mergeHistoryArrays(existing, incomingWithDup);
    assert.equal(merged.length, 2);
    assert.equal(merged[0].id, 20);

    // Large history (> 50 records) is safely capped at 50
    const largeIncoming = Array.from({ length: 75 }, (_, i) => ({
        id: 1000 + i,
        date: '11/29/2026',
        time: '10:00',
        mode: 'time',
        netWpm: 60 + (i % 30),
        accuracy: 95
    }));
    const largeMerged = mergeHistoryArrays(existing, largeIncoming, 50);
    assert.equal(largeMerged.length, 50);

    const lbMerged = mergeLeaderboardArrays(
        [{ id: 1, wpm: 70, accuracy: 95, difficulty: 'medium', mode: 'time', date: '11/29/2026' }],
        [
            { id: 1, wpm: 70, accuracy: 95, difficulty: 'medium', mode: 'time', date: '11/29/2026' },
            { id: 2, wpm: 95, accuracy: 99, difficulty: 'hard', mode: 'words', date: '11/29/2026' }
        ]
    );
    assert.equal(lbMerged.length, 2);
    assert.equal(lbMerged[0].wpm, 95);
});

test('mergePracticeProgress preserves existing completed lessons and best scores', () => {
    const existing = {
        completedLessons: {
            'beg-1': { completed: true, bestWpm: 55, bestAccuracy: 96, attempts: 2 }
        },
        totalSessions: 2,
        bestWpm: 55,
        accuracySum: 192,
        recentSessions: []
    };
    const incoming = {
        completedLessons: {
            'beg-1': { completed: false, bestWpm: 62, bestAccuracy: 91, attempts: 1 },
            'home-1': { completed: true, bestWpm: 68, bestAccuracy: 97, attempts: 1 }
        },
        totalSessions: 3,
        bestWpm: 68,
        accuracySum: 285,
        recentSessions: []
    };

    const merged = mergePracticeProgress(existing, incoming);
    assert.equal(merged.completedLessons['beg-1'].completed, true);
    assert.equal(merged.completedLessons['beg-1'].bestWpm, 62);
    assert.equal(merged.completedLessons['beg-1'].bestAccuracy, 96);
    assert.equal(merged.completedLessons['home-1'].completed, true);
});

test('storage handles QuotaExceededError and preserves settings when clearing history', () => {
    const store = new Map();
    let failQuota = false;
    globalThis.localStorage = {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => {
            if (failQuota) {
                const err = new Error('Quota exceeded');
                err.name = 'QuotaExceededError';
                throw err;
            }
            store.set(k, String(v));
        },
        removeItem: (k) => store.delete(k)
    };

    safeSetStorage(STORAGE_KEYS.SETTINGS, { theme: 'oled' });
    safeSetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, { totalSessions: 4 });
    saveTestRecord({ id: 1, netWpm: 80, accuracy: 97 });

    // Clear history must preserve settings and practice progress
    clearAllHistory();
    assert.deepEqual(safeGetStorage(STORAGE_KEYS.HISTORY, []), []);
    assert.equal(safeGetStorage(STORAGE_KEYS.SETTINGS, {}).theme, 'oled');
    assert.equal(safeGetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, {}).totalSessions, 4);

    // Simulate QuotaExceededError
    failQuota = true;
    const writeRes = safeSetStorage(STORAGE_KEYS.HISTORY, [{ id: 2, netWpm: 90 }]);
    assert.equal(writeRes.ok, false);
    assert.equal(writeRes.quotaExceeded, true);

    delete globalThis.localStorage;
});
