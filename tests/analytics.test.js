import test from 'node:test';
import assert from 'node:assert/strict';

import {
    computeHistoryStats,
    filterHistoryRecords,
    analyzeTypingErrors,
    computeSessionComparison
} from '../src/js/features/analytics-math.js';

test('computeHistoryStats handles empty, single-record, and large datasets', () => {
    const empty = computeHistoryStats([]);
    assert.deepEqual(empty, {
        count: 0,
        bestWpm: 0,
        avgWpm: 0,
        bestAccuracy: 100,
        avgAccuracy: 100,
        recentAvgWpm: 0,
        improvementDelta: null
    });

    const single = computeHistoryStats([{ netWpm: 72, accuracy: 96 }]);
    assert.equal(single.count, 1);
    assert.equal(single.bestWpm, 72);
    assert.equal(single.avgWpm, 72);
    assert.equal(single.bestAccuracy, 96);
    assert.equal(single.recentAvgWpm, 72);
    assert.equal(single.improvementDelta, null);

    // 50-record large dataset: newest 5 = 90 WPM, previous 5 = 70 WPM => +20 WPM trend
    const large = [];
    for (let i = 0; i < 50; i++) {
        large.push({ netWpm: i < 5 ? 90 : 70, accuracy: i === 0 ? 99 : 94 });
    }
    const largeStats = computeHistoryStats(large);
    assert.equal(largeStats.count, 50);
    assert.equal(largeStats.bestWpm, 90);
    assert.equal(largeStats.avgWpm, 72);
    assert.equal(largeStats.recentAvgWpm, 90);
    assert.equal(largeStats.bestAccuracy, 99);
    assert.equal(largeStats.improvementDelta, 20);
});

test('filterHistoryRecords filters by range, mode, and difficulty', () => {
    const sample = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        mode: i % 2 === 0 ? 'time' : 'words',
        difficulty: i < 3 ? 'hard' : 'medium',
        netWpm: 60 + i
    }));

    assert.equal(filterHistoryRecords(sample, { range: 'recent', mode: 'all', difficulty: 'all' }).length, 10);
    assert.equal(filterHistoryRecords(sample, { range: 'all', mode: 'all', difficulty: 'all' }).length, 15);
    assert.equal(filterHistoryRecords(sample, { range: 'all', mode: 'words', difficulty: 'all' }).length, 7);
    assert.equal(filterHistoryRecords(sample, { range: 'all', mode: 'time', difficulty: 'hard' }).length, 2);
});

test('analyzeTypingErrors computes top mistyped chars, weak groups, error rate, and fluctuations', () => {
    const analysis = analyzeTypingErrors(
        { e: 4, t: 2, ' ': 1, '7': 1, ',': 2 },
        200,
        10,
        [{ netWpm: 0 }, { netWpm: 50 }, { netWpm: 70 }, { netWpm: 60 }]
    );

    assert.equal(analysis.topMistyped[0].key, 'e');
    assert.equal(analysis.topMistyped[0].count, 4);
    assert.equal(analysis.topMistyped[0].sharePct, 40);
    assert.equal(analysis.errorRatePct, 5);
    assert.equal(analysis.fluctuation.minWpm, 50);
    assert.equal(analysis.fluctuation.maxWpm, 70);
    assert.equal(analysis.fluctuation.rangeWpm, 20);

    const groupsMap = Object.fromEntries(analysis.weakGroups.map(g => [g.group, g.count]));
    assert.equal(groupsMap.Vowels, 4);
    assert.equal(groupsMap.Consonants, 2);
    assert.equal(groupsMap['Punctuation & Symbols'], 2);
    assert.equal(groupsMap.Space, 1);
    assert.equal(groupsMap.Numbers, 1);
});

test('computeSessionComparison handles no prior history and new personal best', () => {
    const noPrior = computeSessionComparison(80, 97, []);
    assert.equal(noPrior.hasPrior, false);

    const withPrior = computeSessionComparison(85, 98, [
        { netWpm: 70, accuracy: 94 },
        { netWpm: 80, accuracy: 96 }
    ]);
    assert.equal(withPrior.hasPrior, true);
    assert.equal(withPrior.deltaFromAvg, 10);
    assert.equal(withPrior.isNewPersonalBest, true);
});
