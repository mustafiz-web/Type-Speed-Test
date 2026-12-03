/**
 * FlashType — Backup & Restore Service
 * Exports full versioned local backups and applies validated merge/replace restores.
 */

import { STORAGE_KEYS, safeGetStorage, safeSetStorage } from './storage.js';
import {
    CURRENT_BACKUP_SCHEMA_VERSION,
    parseAndValidateBackup,
    mergeHistoryArrays,
    mergeLeaderboardArrays,
    mergePracticeProgress
} from './backup-schema.js';
import {
    getPersistedSnapshot,
    applyValidatedSettingsToConfig,
    saveAllSettings,
    applyAllSettings,
    syncMainConfigBarUI
} from '../settings/settings-manager.js';
import { mergeMistakeProfile } from '../features/practice-curriculum.js';
import { computeHistoryStats } from '../features/analytics-math.js';

export function createFullBackup() {
    const history = safeGetStorage(STORAGE_KEYS.HISTORY, []);
    const leaderboard = safeGetStorage(STORAGE_KEYS.LEADERBOARD, []);
    const practiceProgress = safeGetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, null);
    const mistakeProfile = safeGetStorage(STORAGE_KEYS.MISTAKE_PROFILE, {});
    const achievements = safeGetStorage(STORAGE_KEYS.ACHIEVEMENTS, []);

    const backupData = {
        app: 'FlashType',
        type: 'full',
        schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
        version: '2.0.0',
        exportedAt: new Date().toISOString(),
        data: {
            typingStatsHistory: Array.isArray(history) ? history : [],
            personalRecords: computeHistoryStats(Array.isArray(history) ? history : []),
            typingLeaderboard: Array.isArray(leaderboard) ? leaderboard : [],
            flashTypeSettings: getPersistedSnapshot(),
            flashTypePracticeProgress: practiceProgress,
            flashTypeMistakeProfile: mistakeProfile,
            flashTypeAchievements: Array.isArray(achievements) ? achievements : []
        }
    };

    return JSON.stringify(backupData, null, 2);
}

// Alias for compatibility
export const createHistoryBackup = createFullBackup;

export function createSettingsBackup() {
    return JSON.stringify({
        app: 'FlashType',
        type: 'settings',
        schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
        version: '2.0.0',
        exportedAt: new Date().toISOString(),
        settings: getPersistedSnapshot()
    }, null, 2);
}

/**
 * Applies a previously validated backup object in either 'merge' or 'replace' mode.
 */
export function applyValidatedBackup(validatedResult, mode = 'merge') {
    if (!validatedResult || !validatedResult.valid) {
        return { success: false, error: validatedResult?.error || 'Invalid backup.' };
    }

    try {
        if (validatedResult.type === 'settings') {
            applyValidatedSettingsToConfig(validatedResult.sanitized.settings);
            saveAllSettings();
            applyAllSettings();
            syncMainConfigBarUI();
            return { success: true, restored: 'settings' };
        }

        const {
            typingStatsHistory,
            typingLeaderboard,
            flashTypePracticeProgress,
            flashTypeMistakeProfile,
            flashTypeAchievements,
            flashTypeSettings
        } = validatedResult.sanitized;

        if (mode === 'replace') {
            const prevSnapshot = {
                history: safeGetStorage(STORAGE_KEYS.HISTORY, []),
                leaderboard: safeGetStorage(STORAGE_KEYS.LEADERBOARD, []),
                practice: safeGetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, null),
                mistakes: safeGetStorage(STORAGE_KEYS.MISTAKE_PROFILE, {}),
                achievements: safeGetStorage(STORAGE_KEYS.ACHIEVEMENTS, [])
            };
            const rollbackReplace = () => {
                safeSetStorage(STORAGE_KEYS.HISTORY, prevSnapshot.history);
                safeSetStorage(STORAGE_KEYS.LEADERBOARD, prevSnapshot.leaderboard);
                if (prevSnapshot.practice !== null) safeSetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, prevSnapshot.practice);
                safeSetStorage(STORAGE_KEYS.MISTAKE_PROFILE, prevSnapshot.mistakes);
                safeSetStorage(STORAGE_KEYS.ACHIEVEMENTS, prevSnapshot.achievements);
            };

            const writes = [
                safeSetStorage(STORAGE_KEYS.HISTORY, typingStatsHistory),
                safeSetStorage(STORAGE_KEYS.LEADERBOARD, typingLeaderboard)
            ];
            if (flashTypePracticeProgress) {
                writes.push(safeSetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, flashTypePracticeProgress));
            }
            if (flashTypeMistakeProfile) {
                writes.push(safeSetStorage(STORAGE_KEYS.MISTAKE_PROFILE, flashTypeMistakeProfile));
            }
            if (Array.isArray(flashTypeAchievements)) {
                writes.push(safeSetStorage(STORAGE_KEYS.ACHIEVEMENTS, flashTypeAchievements));
            }

            const failed = writes.find(r => !r || !r.ok);
            if (failed) {
                rollbackReplace();
                return { success: false, error: failed.error || 'Storage write failed' };
            }

            if (flashTypeSettings) {
                applyValidatedSettingsToConfig(flashTypeSettings);
                saveAllSettings();
                applyAllSettings();
                syncMainConfigBarUI();
            }
        } else {
            // Merge mode (preserves existing data, settings & deduplicates)
            const existingHistory = safeGetStorage(STORAGE_KEYS.HISTORY, []);
            const mergedHistory = mergeHistoryArrays(existingHistory, typingStatsHistory);
            const hRes = safeSetStorage(STORAGE_KEYS.HISTORY, mergedHistory);
            if (!hRes.ok) return { success: false, error: hRes.error || 'Storage write failed' };

            const existingLb = safeGetStorage(STORAGE_KEYS.LEADERBOARD, []);
            const lbRes = safeSetStorage(STORAGE_KEYS.LEADERBOARD, mergeLeaderboardArrays(existingLb, typingLeaderboard));
            if (!lbRes.ok) return { success: false, error: lbRes.error || 'Storage write failed' };

            if (flashTypePracticeProgress) {
                const existingPractice = safeGetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, {});
                const pRes = safeSetStorage(STORAGE_KEYS.PRACTICE_PROGRESS, mergePracticeProgress(existingPractice, flashTypePracticeProgress));
                if (!pRes.ok) return { success: false, error: pRes.error || 'Storage write failed' };
            }
            if (flashTypeMistakeProfile) {
                const existingMistakes = safeGetStorage(STORAGE_KEYS.MISTAKE_PROFILE, {});
                const mRes = safeSetStorage(STORAGE_KEYS.MISTAKE_PROFILE, mergeMistakeProfile(existingMistakes, flashTypeMistakeProfile));
                if (!mRes.ok) return { success: false, error: mRes.error || 'Storage write failed' };
            }
            if (Array.isArray(flashTypeAchievements) && flashTypeAchievements.length > 0) {
                const existingAch = safeGetStorage(STORAGE_KEYS.ACHIEVEMENTS, []);
                const combinedAch = Array.from(new Set([...(Array.isArray(existingAch) ? existingAch : []), ...flashTypeAchievements]));
                const aRes = safeSetStorage(STORAGE_KEYS.ACHIEVEMENTS, combinedAch);
                if (!aRes.ok) return { success: false, error: aRes.error || 'Storage write failed' };
            }
        }

        return { success: true, restored: 'full', mode };
    } catch (e) {
        return { success: false, error: e.message || 'Restore failed' };
    }
}

export function restoreHistoryBackup(jsonString, mode = 'merge') {
    const validated = parseAndValidateBackup(jsonString);
    if (!validated.valid) {
        return { success: false, error: validated.error };
    }
    return applyValidatedBackup(validated, mode);
}
