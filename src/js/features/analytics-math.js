/**
 * FlashType — Pure Analytics & Error Analysis Calculations
 * 100% pure functions operating on real local typing records and session metrics.
 */

/**
 * Computes aggregate personal performance statistics from stored test records.
 * Records are expected newest-first (index 0 = most recent).
 */
export function computeHistoryStats(records = []) {
    if (!Array.isArray(records) || records.length === 0) {
        return {
            count: 0,
            bestWpm: 0,
            avgWpm: 0,
            bestAccuracy: 100,
            avgAccuracy: 100,
            recentAvgWpm: 0,
            improvementDelta: null
        };
    }

    const count = records.length;
    let bestWpm = 0;
    let sumWpm = 0;
    let bestAccuracy = 0;
    let sumAccuracy = 0;

    for (let i = 0; i < count; i++) {
        const wpm = Number(records[i].netWpm) || 0;
        const acc = Number(records[i].accuracy) || 0;
        if (wpm > bestWpm) bestWpm = wpm;
        if (acc > bestAccuracy) bestAccuracy = acc;
        sumWpm += wpm;
        sumAccuracy += acc;
    }

    const avgWpm = Math.round(sumWpm / count);
    const avgAccuracy = Math.round(sumAccuracy / count);

    const recentSlice = records.slice(0, Math.min(5, count));
    const recentAvgWpm = Math.round(
        recentSlice.reduce((acc, r) => acc + (Number(r.netWpm) || 0), 0) / recentSlice.length
    );

    // Improvement trend: compare newest up to 5 tests vs previous up to 5 tests (requires >= 4 records)
    let improvementDelta = null;
    if (count >= 4) {
        const splitSize = Math.min(5, Math.floor(count / 2));
        const newer = records.slice(0, splitSize);
        const older = records.slice(splitSize, splitSize * 2);
        const newerAvg = newer.reduce((a, r) => a + (Number(r.netWpm) || 0), 0) / newer.length;
        const olderAvg = older.reduce((a, r) => a + (Number(r.netWpm) || 0), 0) / older.length;
        improvementDelta = Math.round(newerAvg - olderAvg);
    }

    return {
        count,
        bestWpm,
        avgWpm,
        bestAccuracy,
        avgAccuracy,
        recentAvgWpm,
        improvementDelta
    };
}

/**
 * Filters history records by range ('recent' | 'all'), mode, and difficulty.
 */
export function filterHistoryRecords(records = [], { range = 'recent', mode = 'all', difficulty = 'all' } = {}) {
    if (!Array.isArray(records) || records.length === 0) return [];

    let filtered = records.filter(entry => {
        const entryMode = String(entry.mode || 'time').toLowerCase();
        const entryDiff = String(entry.difficulty || 'medium').toLowerCase();
        if (mode !== 'all' && entryMode !== mode) return false;
        if (difficulty !== 'all' && entryDiff !== difficulty) return false;
        return true;
    });

    if (range === 'recent') {
        filtered = filtered.slice(0, 10);
    }
    return filtered;
}

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

/**
 * Analyzes mistyped characters, weak character groups, error rate, and WPM fluctuations.
 * Does not fabricate finger-level claims.
 */
export function analyzeTypingErrors(
    keyMistakes = {},
    totalKeystrokes = 0,
    incorrectKeystrokes = 0,
    timeSeries = []
) {
    const entries = Object.entries(keyMistakes || {})
        .filter(([, count]) => Number(count) > 0)
        .sort((a, b) => b[1] - a[1]);

    const totalMistakeCount = entries.reduce((sum, [, count]) => sum + count, 0);
    const topMistyped = entries.slice(0, 6).map(([key, count]) => ({
        key,
        count,
        sharePct: totalMistakeCount > 0 ? Math.round((count / totalMistakeCount) * 100) : 0
    }));

    const groupCounts = {
        Vowels: 0,
        Consonants: 0,
        Numbers: 0,
        'Punctuation & Symbols': 0,
        Space: 0
    };

    for (const [char, count] of entries) {
        if (char === ' ') {
            groupCounts.Space += count;
        } else if (/^[0-9]$/.test(char)) {
            groupCounts.Numbers += count;
        } else if (/^[a-zA-Z]$/.test(char)) {
            if (VOWELS.has(char.toLowerCase())) {
                groupCounts.Vowels += count;
            } else {
                groupCounts.Consonants += count;
            }
        } else {
            groupCounts['Punctuation & Symbols'] += count;
        }
    }

    const weakGroups = Object.entries(groupCounts)
        .filter(([, count]) => count > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([group, count]) => ({
            group,
            count,
            sharePct: totalMistakeCount > 0 ? Math.round((count / totalMistakeCount) * 100) : 0
        }));

    const errorRatePct = totalKeystrokes > 0
        ? Math.round((incorrectKeystrokes / totalKeystrokes) * 1000) / 10
        : 0;

    // Performance fluctuations over positive WPM samples
    const wpmSamples = (timeSeries || [])
        .map(s => Number(s.netWpm) || 0)
        .filter(w => w > 0);

    let minWpm = 0;
    let maxWpm = 0;
    let rangeWpm = 0;
    let stdDevWpm = 0;

    if (wpmSamples.length > 0) {
        minWpm = Math.min(...wpmSamples);
        maxWpm = Math.max(...wpmSamples);
        rangeWpm = maxWpm - minWpm;
        const mean = wpmSamples.reduce((a, b) => a + b, 0) / wpmSamples.length;
        const variance = wpmSamples.reduce((a, v) => a + Math.pow(v - mean, 2), 0) / wpmSamples.length;
        stdDevWpm = Math.round(Math.sqrt(variance));
    }

    return {
        topMistyped,
        weakGroups,
        errorRatePct,
        fluctuation: {
            minWpm,
            maxWpm,
            rangeWpm,
            stdDevWpm
        }
    };
}

/**
 * Compares the completed session against prior local history (excluding the just-saved record if desired).
 */
export function computeSessionComparison(sessionNetWpm, sessionAccuracy, priorRecords = []) {
    if (!Array.isArray(priorRecords) || priorRecords.length === 0) {
        return {
            hasPrior: false,
            deltaFromAvg: null,
            deltaFromBest: null,
            isNewPersonalBest: false
        };
    }

    const stats = computeHistoryStats(priorRecords);
    const deltaFromAvg = Math.round(sessionNetWpm - stats.avgWpm);
    const deltaFromBest = Math.round(sessionNetWpm - stats.bestWpm);
    const isNewPersonalBest = sessionNetWpm > stats.bestWpm;

    return {
        hasPrior: true,
        priorAvgWpm: stats.avgWpm,
        priorBestWpm: stats.bestWpm,
        priorAvgAccuracy: stats.avgAccuracy,
        deltaFromAvg,
        deltaFromBest,
        isNewPersonalBest,
        deltaAccuracyFromAvg: Math.round(sessionAccuracy - stats.avgAccuracy)
    };
}
