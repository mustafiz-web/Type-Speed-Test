/**
 * FlashType — Practice Hub & Learning Session Orchestrator
 */

import { engineConfig, engineState } from '../core/app-state.js';
import { wordBanks, cleanCustomText } from '../core/text-generator.js';
import { STORAGE_KEYS, safeGetStorage, safeSetStorage, escapeHtml } from '../services/storage.js';
import { DOM, displayTargetText, syncModeUI } from '../ui/rendering.js';
import { resetStats, initTest } from '../core/typing-engine.js';
import { updateExpectedKeyIndicator } from './keyboard-visualizer.js';
import { showToast } from '../ui/notifications.js';
import {
    PRACTICE_CATEGORIES,
    PRACTICE_LESSONS,
    PRACTICE_MODES,
    getEmptyPracticeProgress,
    mergeMistakeProfile,
    applyPracticeResult,
    computePracticeSummary,
    generateAdaptiveExercise
} from './practice-curriculum.js';

const PRACTICE_PROGRESS_KEY = STORAGE_KEYS.PRACTICE_PROGRESS;
const MISTAKE_PROFILE_KEY = STORAGE_KEYS.MISTAKE_PROFILE;

export let activePracticeCategory = 'beginner';
export let activePracticeMode = 'unlimited';

export function getPracticeProgress() {
    const raw = safeGetStorage(PRACTICE_PROGRESS_KEY, null);
    return raw && typeof raw === 'object' ? raw : getEmptyPracticeProgress();
}

export function getMistakeProfile() {
    const raw = safeGetStorage(MISTAKE_PROFILE_KEY, {});
    return raw && typeof raw === 'object' ? raw : {};
}

export function recordMistakesToProfile(sessionMistakes) {
    if (!sessionMistakes || Object.keys(sessionMistakes).length === 0) return;
    const merged = mergeMistakeProfile(getMistakeProfile(), sessionMistakes);
    safeSetStorage(MISTAKE_PROFILE_KEY, merged);
}

export function recordPracticeCompletion(wpm, accuracy) {
    const info = engineState.activePractice;
    if (!info) return;

    const updated = applyPracticeResult(getPracticeProgress(), {
        lessonId: info.lessonId,
        title: info.title,
        wpm,
        accuracy,
        targetAccuracy: info.targetAccuracy
    });
    safeSetStorage(PRACTICE_PROGRESS_KEY, updated);
    renderPracticeHub();
}

export function setPracticeCategory(categoryId) {
    activePracticeCategory = categoryId;
    renderPracticeHub();
}

export function setSelectedPracticeMode(modeId) {
    activePracticeMode = modeId;
    if (DOM.practiceModeBtns) {
        DOM.practiceModeBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.practiceMode === modeId);
        });
    }
}

export function openPracticeHub() {
    if (DOM.practiceSection) {
        DOM.practiceSection.style.display = 'block';
        renderPracticeHub();
        DOM.practiceSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

export function closePracticeHub() {
    if (DOM.practiceSection) {
        DOM.practiceSection.style.display = 'none';
    }
}

export function exitPracticeMode(restartNormal = true) {
    engineState.activePractice = null;
    if (DOM.activePracticeBanner) {
        DOM.activePracticeBanner.style.display = 'none';
    }
    if (restartNormal) {
        engineConfig.mode = engineConfig.defaultMode || 'time';
        engineConfig.timeLimit = engineConfig.defaultTimeLimit || 30;
        syncModeUI(engineConfig.mode);
        initTest();
    }
}

export function startPracticeLesson(lesson, overrideMode = null) {
    const mode = overrideMode || activePracticeMode;
    let text = lesson.text;

    if (lesson.category === 'custom-practice' || mode === 'custom') {
        text = cleanCustomText(engineConfig.customText) || 'Type at the speed of thought with custom practice material.';
    }

    if (mode === 'timed') {
        engineConfig.mode = 'time';
        engineConfig.timeLimit = 60;
        syncModeUI('time');
    } else {
        engineConfig.mode = 'custom';
        syncModeUI('custom');
    }

    engineState.activePractice = {
        lessonId: lesson.id,
        title: lesson.title,
        category: lesson.category,
        practiceMode: mode,
        targetSkill: lesson.targetSkill,
        targetAccuracy: mode === 'accuracy' ? Math.max(96, lesson.targetAccuracy) : lesson.targetAccuracy
    };

    engineState.targetText = cleanCustomText(text);
    resetStats();
    displayTargetText();
    updateExpectedKeyIndicator();
    updateActivePracticeBanner();

    if (DOM.typingSurface) {
        DOM.typingSurface.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (DOM.typingInput) {
        DOM.typingInput.focus();
    }
}

export function startAdaptiveWeakKeyPractice() {
    const adaptive = generateAdaptiveExercise({
        mistakeProfile: getMistakeProfile(),
        wordBanks,
        wordCount: 24
    });

    engineConfig.mode = 'custom';
    syncModeUI('custom');

    engineState.activePractice = {
        lessonId: null,
        title: 'Adaptive Weak-Key Drill',
        category: 'adaptive',
        practiceMode: 'weak-key',
        targetSkill: adaptive.reason,
        targetAccuracy: 94
    };

    engineState.targetText = adaptive.text;
    resetStats();
    displayTargetText();
    updateExpectedKeyIndicator();
    updateActivePracticeBanner();

    if (DOM.typingSurface) {
        DOM.typingSurface.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (DOM.typingInput) {
        DOM.typingInput.focus();
    }
    showToast(adaptive.reason);
}

export function updateActivePracticeBanner() {
    if (!DOM.activePracticeBanner) return;
    const info = engineState.activePractice;
    if (!info) {
        DOM.activePracticeBanner.style.display = 'none';
        return;
    }

    if (DOM.activePracticeTitle) DOM.activePracticeTitle.textContent = info.title;
    if (DOM.activePracticeSkill) {
        const modeLabel = (PRACTICE_MODES.find(m => m.id === info.practiceMode) || {}).label || 'Practice';
        DOM.activePracticeSkill.textContent = `${modeLabel} · Goal: ${info.targetSkill} (${info.targetAccuracy}%+ accuracy)`;
    }
    DOM.activePracticeBanner.style.display = 'flex';
}

export function renderPracticeHub() {
    const progress = getPracticeProgress();
    const summary = computePracticeSummary(progress);

    if (DOM.practiceCompletedCount) {
        DOM.practiceCompletedCount.textContent = `${summary.completedCount} / ${summary.totalLessons}`;
    }
    if (DOM.practiceBestWpm) {
        DOM.practiceBestWpm.innerHTML = `${escapeHtml(summary.bestWpm)} <small>WPM</small>`;
    }
    if (DOM.practiceAvgAccuracy) {
        DOM.practiceAvgAccuracy.textContent = `${escapeHtml(summary.avgAccuracy)}%`;
    }
    if (DOM.practiceTotalSessions) {
        DOM.practiceTotalSessions.textContent = `${escapeHtml(summary.totalSessions)}`;
    }

    // Adaptive Insight Notice
    if (DOM.practiceAdaptiveReason) {
        const adaptive = generateAdaptiveExercise({
            mistakeProfile: getMistakeProfile(),
            wordBanks,
            wordCount: 12
        });
        DOM.practiceAdaptiveReason.textContent = adaptive.reason;
    }

    // Category Tabs
    if (DOM.practiceCategoryTabs) {
        DOM.practiceCategoryTabs.innerHTML = '';
        PRACTICE_CATEGORIES.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `pill-btn sub-btn practice-cat-btn${cat.id === activePracticeCategory ? ' active' : ''}`;
            btn.textContent = cat.label;
            btn.dataset.category = cat.id;
            btn.addEventListener('click', () => setPracticeCategory(cat.id));
            DOM.practiceCategoryTabs.appendChild(btn);
        });
    }

    // Lesson Cards
    if (DOM.practiceLessonsGrid) {
        const lessons = PRACTICE_LESSONS.filter(l => l.category === activePracticeCategory);
        DOM.practiceLessonsGrid.innerHTML = '';

        lessons.forEach(lesson => {
            const record = progress.completedLessons && progress.completedLessons[lesson.id];
            const isCompleted = Boolean(record && record.completed);

            const card = document.createElement('article');
            card.className = `practice-lesson-card${isCompleted ? ' is-completed' : ''}`;

            const perfText = record
                ? `Best: ${escapeHtml(record.bestWpm)} WPM · ${escapeHtml(record.bestAccuracy)}% (${escapeHtml(record.attempts)}×)`
                : `Target: ${escapeHtml(lesson.targetAccuracy)}%+ accuracy`;

            card.innerHTML = `
                <div class="lesson-card-top">
                    <span class="lesson-level-badge level-${escapeHtml(lesson.level.toLowerCase())}">${escapeHtml(lesson.level)}</span>
                    <span class="lesson-status-badge${isCompleted ? ' completed' : ''}">${isCompleted ? 'Completed' : 'Not Started'}</span>
                </div>
                <h4 class="lesson-title">${escapeHtml(lesson.title)}</h4>
                <p class="lesson-desc">${escapeHtml(lesson.description)}</p>
                <div class="lesson-meta">
                    <span class="lesson-skill">Skill: ${escapeHtml(lesson.targetSkill)}</span>
                    <span class="lesson-perf">${perfText}</span>
                </div>
                <div class="lesson-actions">
                    <button class="liquid-btn primary-btn lesson-start-btn" type="button">Start Lesson</button>
                </div>
            `;

            const startBtn = card.querySelector('.lesson-start-btn');
            startBtn.addEventListener('click', () => startPracticeLesson(lesson));
            DOM.practiceLessonsGrid.appendChild(card);
        });
    }
}
