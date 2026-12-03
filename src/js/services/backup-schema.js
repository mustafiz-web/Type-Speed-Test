/**
 * FlashType — Pure Backup Schema Validation, Preview & Deduplication
 * Zero DOM dependencies; safely validates, previews, and merges local-first backups.
 */

import { validateSettings } from '../settings/settings-manager.js';

export const CURRENT_BACKUP_SCHEMA_VERSION = 2;
const SUPPORTED_VERSIONS = new Set([1, 2, '1', '2', '1.0.0', '2.0.0']);

function sanitizeHistoryRecord(entry) {
    if (!entry || typeof entry !== 'object') return null;
    return {
        id: Number(entry.id) || Date.now(),
        date: String(entry.date || new Date().toLocaleDateString()),
        time: String(entry.time || '00:00'),
        mode: ['time', 'words', 'quote', 'custom'].includes(entry.mode) ? entry.mode : 'time',
        difficulty: ['easy', 'medium', 'hard'].includes(entry.difficulty) ? entry.difficulty : 'medium',
        netWpm: Math.max(0, Number(entry.netWpm) || 0),
        rawWpm: Math.max(0, Number(entry.rawWpm) || 0),
        accuracy: Math.max(0, Math.min(100, Number(entry.accuracy ?? 100))),
        consistency: Math.max(0, Math.min(100, Number(entry.consistency ?? 100))),
        duration: Math.max(0, Number(entry.duration) || 0),
        correctChars: Math.max(0, Number(entry.correctChars) || 0),
        errors: Math.max(0, Number(entry.errors) || 0)
    };
}

function sanitizeLeaderboardRecord(entry) {
    if (!entry || typeof entry !== 'object') return null;
    return {
        id: Number(entry.id) || Date.now(),
        wpm: Math.max(0, Number(entry.wpm) || 0),
        accuracy: Math.max(0, Math.min(100, Number(entry.accuracy ?? 100))),
        difficulty: ['easy', 'medium', 'hard'].includes(entry.difficulty) ? entry.difficulty : 'medium',
        mode: ['time', 'words', 'quote', 'custom'].includes(entry.mode) ? entry.mode : 'time',
        date: String(entry.date || new Date().toLocaleDateString())
    };
}

export function mergeHistoryArrays(existing = [], incoming = [], maxItems = 50) {
    const combined = [...(Array.isArray(existing) ? existing : []), ...(Array.isArray(incoming) ? incoming : [])];
    const seen = new Set();
    const deduped = [];

    for (const item of combined) {
        const clean = sanitizeHistoryRecord(item);
        if (!clean) continue;
        const sig = `${clean.id}|${clean.date}|${clean.time}|${clean.mode}|${clean.netWpm}|${clean.accuracy}`;
        if (!seen.has(sig)) {
            seen.add(sig);
            deduped.push(clean);
        }
    }

    deduped.sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
    return deduped.slice(0, maxItems);
}

export function mergeLeaderboardArrays(existing = [], incoming = [], maxItems = 20) {
    const combined = [...(Array.isArray(existing) ? existing : []), ...(Array.isArray(incoming) ? incoming : [])];
    const seen = new Set();
    const deduped = [];

    for (const item of combined) {
        const clean = sanitizeLeaderboardRecord(item);
        if (!clean) continue;
        const sig = `${clean.id}|${clean.date}|${clean.mode}|${clean.difficulty}|${clean.wpm}|${clean.accuracy}`;
        if (!seen.has(sig)) {
            seen.add(sig);
            deduped.push(clean);
        }
    }

    deduped.sort((a, b) => b.wpm - a.wpm);
    return deduped.slice(0, maxItems);
}

export function mergePracticeProgress(existing = {}, incoming = {}) {
    const a = existing && typeof existing === 'object' ? existing : {};
    const b = incoming && typeof incoming === 'object' ? incoming : {};

    const mergedLessons = { ...(a.completedLessons || {}) };
    if (b.completedLessons && typeof b.completedLessons === 'object') {
        for (const [id, rec] of Object.entries(b.completedLessons)) {
            if (!rec || typeof rec !== 'object') continue;
            const prev = mergedLessons[id];
            if (!prev) {
                mergedLessons[id] = { ...rec };
            } else {
                mergedLessons[id] = {
                    completed: Boolean(prev.completed || rec.completed),
                    bestWpm: Math.max(Number(prev.bestWpm) || 0, Number(rec.bestWpm) || 0),
                    bestAccuracy: Math.max(Number(prev.bestAccuracy) || 0, Number(rec.bestAccuracy) || 0),
                    attempts: Math.max(Number(prev.attempts) || 0, Number(rec.attempts) || 0),
                    lastPracticed: rec.lastPracticed || prev.lastPracticed || ''
                };
            }
        }
    }

    const recentA = Array.isArray(a.recentSessions) ? a.recentSessions : [];
    const recentB = Array.isArray(b.recentSessions) ? b.recentSessions : [];
    const seenRecent = new Set();
    const mergedRecent = [];
    for (const s of [...recentA, ...recentB]) {
        if (!s || typeof s !== 'object') continue;
        const sig = `${s.lessonId}|${s.title}|${s.wpm}|${s.accuracy}|${s.date}`;
        if (!seenRecent.has(sig)) {
            seenRecent.add(sig);
            mergedRecent.push(s);
        }
    }

    return {
        completedLessons: mergedLessons,
        totalSessions: Math.max(Number(a.totalSessions) || 0, Number(b.totalSessions) || 0),
        bestWpm: Math.max(Number(a.bestWpm) || 0, Number(b.bestWpm) || 0),
        accuracySum: Math.max(Number(a.accuracySum) || 0, Number(b.accuracySum) || 0),
        recentSessions: mergedRecent.slice(0, 20)
    };
}

export function parseAndValidateBackup(jsonString) {
    if (typeof jsonString !== 'string' || jsonString.trim().length === 0) {
        return { valid: false, error: 'Backup file is empty.' };
    }

    let parsed;
    try {
        parsed = JSON.parse(jsonString);
    } catch {
        return { valid: false, error: 'Invalid JSON syntax.' };
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { valid: false, error: 'Backup root must be a JSON object.' };
    }

    if (parsed.app && parsed.app !== 'FlashType') {
        return { valid: false, error: `Unsupported application "${parsed.app}".` };
    }

    const rawVersion = parsed.schemaVersion ?? parsed.version;
    if (rawVersion !== undefined && !SUPPORTED_VERSIONS.has(rawVersion)) {
        return { valid: false, error: `Unsupported backup schema version (${rawVersion}).` };
    }

    // Settings-only backup
    if (parsed.type === 'settings' && parsed.settings && typeof parsed.settings === 'object') {
        const validatedSettings = validateSettings(parsed.settings);
        return {
            valid: true,
            type: 'settings',
            schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
            exportedAt: String(parsed.exportedAt || 'Unknown'),
            preview: {
                historyCount: 0,
                leaderboardCount: 0,
                practiceSessions: 0,
                completedLessons: 0,
                achievementsCount: 0,
                hasSettings: true
            },
            sanitized: {
                settings: validatedSettings
            }
        };
    }

    // Full backup
    if (!parsed.data || typeof parsed.data !== 'object') {
        return { valid: false, error: 'Missing backup "data" payload.' };
    }

    const d = parsed.data;
    const history = Array.isArray(d.typingStatsHistory)
        ? d.typingStatsHistory.map(sanitizeHistoryRecord).filter(Boolean)
        : [];
    const leaderboard = Array.isArray(d.typingLeaderboard)
        ? d.typingLeaderboard.map(sanitizeLeaderboardRecord).filter(Boolean)
        : [];
    const practiceProgress = (d.flashTypePracticeProgress && typeof d.flashTypePracticeProgress === 'object')
        ? d.flashTypePracticeProgress
        : null;
    const mistakeProfile = (d.flashTypeMistakeProfile && typeof d.flashTypeMistakeProfile === 'object')
        ? d.flashTypeMistakeProfile
        : null;
    const achievements = Array.isArray(d.flashTypeAchievements) ? d.flashTypeAchievements : [];
    const settings = d.flashTypeSettings
        ? validateSettings(d.flashTypeSettings)
        : (typeof d.theme === 'string' ? validateSettings({ theme: d.theme }) : null);

    const completedLessons = practiceProgress && practiceProgress.completedLessons
        ? Object.values(practiceProgress.completedLessons).filter(l => l && l.completed).length
        : 0;

    return {
        valid: true,
        type: 'full',
        schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
        exportedAt: String(parsed.exportedAt || 'Unknown'),
        preview: {
            historyCount: history.length,
            leaderboardCount: leaderboard.length,
            practiceSessions: practiceProgress ? (Number(practiceProgress.totalSessions) || 0) : 0,
            completedLessons,
            achievementsCount: achievements.length,
            hasSettings: Boolean(settings)
        },
        sanitized: {
            typingStatsHistory: history,
            typingLeaderboard: leaderboard,
            flashTypePracticeProgress: practiceProgress,
            flashTypeMistakeProfile: mistakeProfile,
            flashTypeAchievements: achievements,
            flashTypeSettings: settings
        }
    };
}
