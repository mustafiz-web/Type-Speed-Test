/**
 * FlashType — Centralized LocalStorage Service & HTML Utilities
 * Manages all browser-local storage keys with safe JSON parsing,
 * quota error handling, and XSS-safe HTML escaping.
 */

export const STORAGE_KEYS = {
    HISTORY: 'typingStatsHistory',
    LEADERBOARD: 'typingLeaderboard',
    SETTINGS: 'flashTypeSettings',
    PRACTICE_PROGRESS: 'flashTypePracticeProgress',
    MISTAKE_PROFILE: 'flashTypeMistakeProfile',
    ACHIEVEMENTS: 'flashTypeAchievements',
    SCHEMA_VERSION: 'flashTypeStorageSchemaVersion',
    // Legacy keys cleaned up on full reset
    LEGACY_THEME: 'theme',
    LEGACY_SOUND: 'flashTypeSoundSettings',
    LEGACY_KEYBOARD: 'flashTypeKeyboardSettings'
};

export function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

export function safeGetStorage(key, fallback = []) {
    try {
        if (typeof localStorage === 'undefined') return fallback;
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    } catch (e) {
        console.warn(`SafeStorage: Corrupted key "${key}", using fallback.`, e);
        return fallback;
    }
}

export function safeSetStorage(key, val) {
    try {
        if (typeof localStorage === 'undefined') {
            return { ok: false, error: 'LocalStorage unavailable' };
        }
        localStorage.setItem(key, JSON.stringify(val));
        return { ok: true };
    } catch (e) {
        const isQuota = e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014);
        console.error(`SafeStorage: Failed to write "${key}":`, e);
        return { ok: false, quotaExceeded: Boolean(isQuota), error: e.message || 'Storage write failed' };
    }
}

export function safeRemoveStorage(key) {
    try {
        if (typeof localStorage === 'undefined') return { ok: false };
        localStorage.removeItem(key);
        return { ok: true };
    } catch (e) {
        console.error(`SafeStorage: Failed to remove "${key}":`, e);
        return { ok: false, error: e.message };
    }
}

export function getHistory() {
    const raw = safeGetStorage(STORAGE_KEYS.HISTORY, []);
    return Array.isArray(raw) ? raw : [];
}

export function saveTestRecord(record, onSaveCallback) {
    let history = getHistory();
    history.unshift(record);
    if (history.length > 50) history = history.slice(0, 50);

    let res = safeSetStorage(STORAGE_KEYS.HISTORY, history);
    // Graceful quota fallback: trim older entries if storage is full
    while (!res.ok && res.quotaExceeded && history.length > 5) {
        history = history.slice(0, Math.max(5, Math.floor(history.length / 2)));
        res = safeSetStorage(STORAGE_KEYS.HISTORY, history);
    }

    if (typeof onSaveCallback === 'function') {
        onSaveCallback(history);
    }
    return res;
}

export function clearAllHistory(onClearCallback) {
    try {
        safeRemoveStorage(STORAGE_KEYS.HISTORY);
        safeRemoveStorage(STORAGE_KEYS.LEADERBOARD);
        if (typeof onClearCallback === 'function') {
            onClearCallback();
        }
        return { ok: true };
    } catch (e) {
        console.error("Failed to clear history:", e);
        return { ok: false, error: e.message };
    }
}

export function resetAllApplicationData(onResetCallback) {
    try {
        Object.values(STORAGE_KEYS).forEach(key => safeRemoveStorage(key));
        if (typeof onResetCallback === 'function') {
            onResetCallback();
        }
        return { ok: true };
    } catch (e) {
        console.error("Failed to reset application data:", e);
        return { ok: false, error: e.message };
    }
}

export function getStorageUsageBytes() {
    try {
        if (typeof localStorage === 'undefined') return 0;
        let bytes = 0;
        Object.values(STORAGE_KEYS).forEach(key => {
            const val = localStorage.getItem(key);
            if (val) bytes += (key.length + val.length) * 2;
        });
        return bytes;
    } catch {
        return 0;
    }
}
