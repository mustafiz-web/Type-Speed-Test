import test from 'node:test';
import assert from 'node:assert/strict';

import {
    PRACTICE_CATEGORIES,
    PRACTICE_LESSONS,
    PRACTICE_MODES,
    getEmptyPracticeProgress,
    mergeMistakeProfile,
    applyPracticeResult,
    computePracticeSummary,
    generateAdaptiveExercise
} from '../src/js/features/practice-curriculum.js';
import { wordBanks } from '../src/js/core/text-generator.js';

test('practice curriculum covers all 11 categories and 5 modes', () => {
    assert.equal(PRACTICE_CATEGORIES.length, 11);
    assert.equal(PRACTICE_MODES.length, 5);
    for (const cat of PRACTICE_CATEGORIES) {
        const lessons = PRACTICE_LESSONS.filter(l => l.category === cat.id);
        assert.ok(lessons.length >= 1, `Missing lessons for category ${cat.id}`);
    }
});

test('applyPracticeResult and computePracticeSummary track real progress without fake stats', () => {
    let progress = getEmptyPracticeProgress();
    const emptySummary = computePracticeSummary(progress);
    assert.equal(emptySummary.completedCount, 0);
    assert.equal(emptySummary.totalSessions, 0);
    assert.equal(emptySummary.bestWpm, 0);
    assert.equal(emptySummary.avgAccuracy, 100);

    // Attempt below targetAccuracy does not mark completed
    progress = applyPracticeResult(progress, {
        lessonId: 'beg-1',
        title: 'Index Finger Anchors',
        wpm: 38,
        accuracy: 85,
        targetAccuracy: 92
    });
    assert.equal(progress.completedLessons['beg-1'].completed, false);
    assert.equal(computePracticeSummary(progress).completedCount, 0);

    // Attempt meeting targetAccuracy marks completed
    progress = applyPracticeResult(progress, {
        lessonId: 'beg-1',
        title: 'Index Finger Anchors',
        wpm: 45,
        accuracy: 95,
        targetAccuracy: 92
    });
    assert.equal(progress.completedLessons['beg-1'].completed, true);
    assert.equal(progress.completedLessons['beg-1'].attempts, 2);

    const summary = computePracticeSummary(progress);
    assert.equal(summary.completedCount, 1);
    assert.equal(summary.totalSessions, 2);
    assert.equal(summary.bestWpm, 45);
    assert.equal(summary.avgAccuracy, 90);
});

test('generateAdaptiveExercise adapts to recorded mistyped keys', () => {
    const fallback = generateAdaptiveExercise({ mistakeProfile: {}, wordBanks });
    assert.equal(fallback.isPersonalized, false);
    assert.ok(fallback.text.length > 0);

    const merged = mergeMistakeProfile({ q: 3 }, { q: 2, z: 4, ' ': 5 });
    assert.equal(merged.q, 5);
    assert.equal(merged.z, 4);

    const adaptive = generateAdaptiveExercise({ mistakeProfile: merged, wordBanks, wordCount: 16 });
    assert.equal(adaptive.isPersonalized, true);
    assert.deepEqual(adaptive.weakKeys, ['q', 'z']);
    assert.equal(adaptive.text.split(' ').length, 16);
});
