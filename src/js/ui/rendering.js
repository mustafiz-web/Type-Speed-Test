/**
 * FlashType — UI Rendering & DOM Management
 */

import { engineConfig, engineState } from '../core/app-state.js';
import { generateWords } from '../core/text-generator.js';
import { escapeHtml, getHistory } from '../services/storage.js';
import { computeHistoryStats, filterHistoryRecords } from '../features/analytics-math.js';
import { drawHistoryTrendChart } from '../features/analytics.js';

export const historyFilterState = {
    range: 'recent',
    mode: 'all',
    difficulty: 'all'
};

export function setHistoryFilter(key, value) {
    historyFilterState[key] = value;
    updatePersonalRecordsUI();
}

export function getFilteredHistory() {
    return filterHistoryRecords(getHistory(), historyFilterState);
}

export const DOM = {
    sentenceDisplay: null,
    typingInput: null,
    typingSurface: null,
    liquidCaret: null,
    timerDisplay: null,
    wpmDisplay: null,
    rawWpmDisplay: null,
    accuracyDisplay: null,
    errorsDisplay: null,
    progressBar: null,
    resultsSection: null,
    
    // Detailed Result Metrics
    finalWpm: null,
    finalRawWpm: null,
    finalAccuracy: null,
    finalTime: null,
    finalCorrectChars: null,
    finalIncorrectChars: null,
    finalExtraChars: null,
    finalCorrectedErrors: null,
    finalUncorrectedErrors: null,
    finalConsistency: null,
    
    // Graph & Heatmap Elements
    wpmChartCanvas: null,
    historyTrendCanvas: null,
    sessionComparisonBar: null,
    sessionErrorRate: null,
    sessionFluctuation: null,
    weakGroupsBadges: null,
    mistypedKeysBox: null,
    mistypedBadges: null,
    
    // Virtual Keyboard
    virtualKeyboardWrapper: null,
    virtualKeyboard: null,
    toggleKeyboardQuickBtn: null,
    closeKeyboardBtn: null,
    settingKeyboardToggle: null,
    keyboardModeBtns: [],
    keyboardSizeBtns: [],
    settingKeyboardHighlightToggle: null,
    
    // Navigation & Actions
    brandLogo: null,
    navTestBtn: null,
    navPracticeBtn: null,
    navStatsBtn: null,
    navLeaderboardBtn: null,
    openSettingsBtn: null,
    restartBtn: null,
    resultsRestartBtn: null,
    shareResultBtn: null,
    exportResultCsvBtn: null,
    exportResultJsonBtn: null,
    themeToggle: null,
    bgAnimation: null,
    focusNotice: null,
    pauseNotice: null,
    
    // Personal Records & History
    personalRecordsSection: null,
    recordBestWpm: null,
    recordAvgWpm: null,
    recordRecentAvgWpm: null,
    recordTrend: null,
    recordBestAccuracy: null,
    recordTotalTests: null,
    historyRangeBtns: [],
    historyModeFilter: null,
    historyDiffFilter: null,
    historyTableBody: null,
    exportAllHistoryBtn: null,
    clearHistoryBtn: null,
    
    // Leaderboard
    leaderboardSection: null,
    leaderboardList: null,
    leaderboardFilterBtns: [],

    // Practice & Learning System
    practiceSection: null,
    practiceCompletedCount: null,
    practiceBestWpm: null,
    practiceAvgAccuracy: null,
    practiceTotalSessions: null,
    practiceAdaptiveReason: null,
    practiceStartAdaptiveBtn: null,
    practiceBackToTestBtn: null,
    practiceModeBtns: [],
    practiceCategoryTabs: null,
    practiceLessonsGrid: null,
    activePracticeBanner: null,
    activePracticeTitle: null,
    activePracticeSkill: null,
    exitPracticeBannerBtn: null,
    
    // Mode & Sub Controls
    modeBtns: [],
    difficultyBtns: [],
    timeOptions: null,
    wordsOptions: null,
    quoteOptions: null,
    customOptions: null,
    togglePunctuation: null,
    toggleNumbers: null,
    
    // Settings Modal
    settingsModal: null,
    closeSettingsBtn: null,
    settingsTabs: [],
    settingsPanels: [],
    accentBtns: [],
    fontFamilyBtns: [],
    fontSizeBtns: [],
    lineHeightBtns: [],
    fontWeightBtns: [],
    caretStyleBtns: [],
    typingHighlightBtns: [],
    settingAutoScrollToggle: null,
    settingPauseOnBlurToggle: null,
    settingFocusDimmingToggle: null,
    settingSoundToggle: null,
    soundProfileSelect: null,
    soundProfileDesc: null,
    soundVolumeSlider: null,
    soundVolumeValue: null,
    keyPressVolumeSlider: null,
    keyPressVolumeValue: null,
    keyReleaseVolumeSlider: null,
    keyReleaseVolumeValue: null,
    specialKeyVolumeSlider: null,
    specialKeyVolumeValue: null,
    settingSoundVariationToggle: null,
    soundPreviewBtn: null,
    soundOptionBtns: [],
    animationIntensityBtns: [],
    settingReducedMotionToggle: null,
    settingDisableEffectsToggle: null,
    defaultModeBtns: [],
    defaultTimeBtns: [],
    defaultDiffBtns: [],
    exportFullBackupBtn: null,
    exportSettingsBtn: null,
    settingsExportHistoryBtn: null,
    importBackupBtn: null,
    importBackupInput: null,
    resetSettingsBtn: null,
    settingsClearHistoryBtn: null,
    resetAllAppDataBtn: null,
    storageUsageText: null,
    restorePreviewModal: null,
    restorePreviewSummary: null,
    closeRestoreModalBtn: null,
    cancelRestoreBtn: null,
    confirmMergeRestoreBtn: null,
    confirmReplaceRestoreBtn: null,
    resetAppDataModal: null,
    closeResetAppModalBtn: null,
    cancelResetAppBtn: null,
    confirmResetAppBtn: null,
    setDarkThemeBtn: null,
    setLightThemeBtn: null,
    setOledThemeBtn: null,
    
    // Custom Text Modal
    customModal: null,
    openCustomModalBtn: null,
    customTextInput: null,
    saveCustomTextBtn: null,
    cancelCustomTextBtn: null,
    closeCustomModalBtn: null,
    
    // Clear History Modal
    clearHistoryModal: null,
    confirmClearHistoryBtn: null,
    cancelClearHistoryBtn: null,
    closeClearModalBtn: null,
    
    // Toast Notification
    glassToast: null,
    toastMessage: null,

    init() {
        this.sentenceDisplay = document.getElementById('sentenceDisplay');
        this.typingInput = document.getElementById('typingInput');
        this.typingSurface = document.getElementById('typingSurface');
        this.liquidCaret = document.getElementById('liquidCaret');
        this.timerDisplay = document.getElementById('timer');
        this.wpmDisplay = document.getElementById('wpm');
        this.rawWpmDisplay = document.getElementById('rawWpm');
        this.accuracyDisplay = document.getElementById('accuracy');
        this.errorsDisplay = document.getElementById('errorsCount');
        this.progressBar = document.getElementById('progressBar');
        this.resultsSection = document.getElementById('resultsSection');
        
        this.finalWpm = document.getElementById('finalWpm');
        this.finalRawWpm = document.getElementById('finalRawWpm');
        this.finalAccuracy = document.getElementById('finalAccuracy');
        this.finalTime = document.getElementById('finalTime');
        this.finalCorrectChars = document.getElementById('finalCorrectChars');
        this.finalIncorrectChars = document.getElementById('finalIncorrectChars');
        this.finalExtraChars = document.getElementById('finalExtraChars');
        this.finalCorrectedErrors = document.getElementById('finalCorrectedErrors');
        this.finalUncorrectedErrors = document.getElementById('finalUncorrectedErrors');
        this.finalConsistency = document.getElementById('finalConsistency');
        
        this.wpmChartCanvas = document.getElementById('wpmChartCanvas');
        this.historyTrendCanvas = document.getElementById('historyTrendCanvas');
        this.sessionComparisonBar = document.getElementById('sessionComparisonBar');
        this.sessionErrorRate = document.getElementById('sessionErrorRate');
        this.sessionFluctuation = document.getElementById('sessionFluctuation');
        this.weakGroupsBadges = document.getElementById('weakGroupsBadges');
        this.mistypedKeysBox = document.getElementById('mistypedKeysBox');
        this.mistypedBadges = document.getElementById('mistypedBadges');
        
        this.virtualKeyboardWrapper = document.getElementById('virtualKeyboardWrapper');
        this.virtualKeyboard = document.getElementById('virtualKeyboard');
        this.toggleKeyboardQuickBtn = document.getElementById('toggleKeyboardQuickBtn');
        this.closeKeyboardBtn = document.getElementById('closeKeyboardBtn');
        this.settingKeyboardToggle = document.getElementById('settingKeyboardToggle');
        this.keyboardModeBtns = Array.from(document.querySelectorAll('[data-kb-mode]'));
        this.keyboardSizeBtns = Array.from(document.querySelectorAll('[data-kb-size]'));
        this.settingKeyboardHighlightToggle = document.getElementById('settingKeyboardHighlightToggle');
        
        this.brandLogo = document.getElementById('brandLogo');
        this.navTestBtn = document.getElementById('navTestBtn');
        this.navPracticeBtn = document.getElementById('navPracticeBtn');
        this.navStatsBtn = document.getElementById('navStatsBtn');
        this.navLeaderboardBtn = document.getElementById('navLeaderboardBtn');
        this.openSettingsBtn = document.getElementById('openSettingsBtn');
        this.restartBtn = document.getElementById('restartBtn');
        this.resultsRestartBtn = document.getElementById('resultsRestartBtn');
        this.shareResultBtn = document.getElementById('shareResultBtn');
        this.exportResultCsvBtn = document.getElementById('exportResultCsvBtn');
        this.exportResultJsonBtn = document.getElementById('exportResultJsonBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.bgAnimation = document.getElementById('bgAnimation');
        this.focusNotice = document.getElementById('focusNotice');
        this.pauseNotice = document.getElementById('pauseNotice');
        
        this.personalRecordsSection = document.getElementById('personalRecordsSection');
        this.recordBestWpm = document.getElementById('recordBestWpm');
        this.recordAvgWpm = document.getElementById('recordAvgWpm');
        this.recordRecentAvgWpm = document.getElementById('recordRecentAvgWpm');
        this.recordTrend = document.getElementById('recordTrend');
        this.recordBestAccuracy = document.getElementById('recordBestAccuracy');
        this.recordTotalTests = document.getElementById('recordTotalTests');
        this.historyRangeBtns = Array.from(document.querySelectorAll('#historyRangeFilters .sub-btn'));
        this.historyModeFilter = document.getElementById('historyModeFilter');
        this.historyDiffFilter = document.getElementById('historyDiffFilter');
        this.historyTableBody = document.getElementById('historyTableBody');
        this.exportAllHistoryBtn = document.getElementById('exportAllHistoryBtn');
        this.clearHistoryBtn = document.getElementById('clearHistoryBtn');
        
        this.leaderboardSection = document.getElementById('leaderboardSection');
        this.leaderboardList = document.getElementById('leaderboardList');
        this.leaderboardFilterBtns = Array.from(document.querySelectorAll('.leaderboard-filters .sub-btn'));

        this.practiceSection = document.getElementById('practiceSection');
        this.practiceCompletedCount = document.getElementById('practiceCompletedCount');
        this.practiceBestWpm = document.getElementById('practiceBestWpm');
        this.practiceAvgAccuracy = document.getElementById('practiceAvgAccuracy');
        this.practiceTotalSessions = document.getElementById('practiceTotalSessions');
        this.practiceAdaptiveReason = document.getElementById('practiceAdaptiveReason');
        this.practiceStartAdaptiveBtn = document.getElementById('practiceStartAdaptiveBtn');
        this.practiceBackToTestBtn = document.getElementById('practiceBackToTestBtn');
        this.practiceModeBtns = Array.from(document.querySelectorAll('#practiceModeControl .sub-btn'));
        this.practiceCategoryTabs = document.getElementById('practiceCategoryTabs');
        this.practiceLessonsGrid = document.getElementById('practiceLessonsGrid');
        this.activePracticeBanner = document.getElementById('activePracticeBanner');
        this.activePracticeTitle = document.getElementById('activePracticeTitle');
        this.activePracticeSkill = document.getElementById('activePracticeSkill');
        this.exitPracticeBannerBtn = document.getElementById('exitPracticeBannerBtn');
        
        this.modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
        this.difficultyBtns = Array.from(document.querySelectorAll('.difficulty-btn'));
        this.timeOptions = document.getElementById('timeOptions');
        this.wordsOptions = document.getElementById('wordsOptions');
        this.quoteOptions = document.getElementById('quoteOptions');
        this.customOptions = document.getElementById('customOptions');
        this.togglePunctuation = document.getElementById('togglePunctuation');
        this.toggleNumbers = document.getElementById('toggleNumbers');
        
        this.settingsModal = document.getElementById('settingsModal');
        this.closeSettingsBtn = document.getElementById('closeSettingsBtn');
        this.settingsTabs = Array.from(document.querySelectorAll('.settings-tab-btn'));
        this.settingsPanels = Array.from(document.querySelectorAll('.settings-panel'));
        this.accentBtns = Array.from(document.querySelectorAll('[data-accent]'));
        this.fontFamilyBtns = Array.from(document.querySelectorAll('#fontFamilyControl .sub-btn'));
        this.fontSizeBtns = Array.from(document.querySelectorAll('#fontSizeControl .sub-btn'));
        this.lineHeightBtns = Array.from(document.querySelectorAll('[data-line-height]'));
        this.fontWeightBtns = Array.from(document.querySelectorAll('[data-font-weight]'));
        this.caretStyleBtns = Array.from(document.querySelectorAll('#caretStyleControl .sub-btn'));
        this.typingHighlightBtns = Array.from(document.querySelectorAll('[data-highlight]'));
        this.settingAutoScrollToggle = document.getElementById('settingAutoScrollToggle');
        this.settingPauseOnBlurToggle = document.getElementById('settingPauseOnBlurToggle');
        this.settingFocusDimmingToggle = document.getElementById('settingFocusDimmingToggle');
        this.settingSoundToggle = document.getElementById('settingSoundToggle');
        this.soundProfileSelect = document.getElementById('soundProfileSelect');
        this.soundProfileDesc = document.getElementById('soundProfileDesc');
        this.soundVolumeSlider = document.getElementById('soundVolumeSlider');
        this.soundVolumeValue = document.getElementById('soundVolumeValue');
        this.keyPressVolumeSlider = document.getElementById('keyPressVolumeSlider');
        this.keyPressVolumeValue = document.getElementById('keyPressVolumeValue');
        this.keyReleaseVolumeSlider = document.getElementById('keyReleaseVolumeSlider');
        this.keyReleaseVolumeValue = document.getElementById('keyReleaseVolumeValue');
        this.specialKeyVolumeSlider = document.getElementById('specialKeyVolumeSlider');
        this.specialKeyVolumeValue = document.getElementById('specialKeyVolumeValue');
        this.settingSoundVariationToggle = document.getElementById('settingSoundVariationToggle');
        this.soundPreviewBtn = document.getElementById('soundPreviewBtn');
        this.soundOptionBtns = Array.from(document.querySelectorAll('#soundOptionsGroup .sub-btn'));
        this.animationIntensityBtns = Array.from(document.querySelectorAll('[data-anim-intensity]'));
        this.settingReducedMotionToggle = document.getElementById('settingReducedMotionToggle');
        this.settingDisableEffectsToggle = document.getElementById('settingDisableEffectsToggle');
        this.defaultModeBtns = Array.from(document.querySelectorAll('[data-default-mode]'));
        this.defaultTimeBtns = Array.from(document.querySelectorAll('[data-default-time]'));
        this.defaultDiffBtns = Array.from(document.querySelectorAll('[data-default-diff]'));
        this.exportFullBackupBtn = document.getElementById('exportFullBackupBtn');
        this.exportSettingsBtn = document.getElementById('exportSettingsBtn');
        this.settingsExportHistoryBtn = document.getElementById('settingsExportHistoryBtn');
        this.importBackupBtn = document.getElementById('importBackupBtn');
        this.importBackupInput = document.getElementById('importBackupInput');
        this.resetSettingsBtn = document.getElementById('resetSettingsBtn');
        this.settingsClearHistoryBtn = document.getElementById('settingsClearHistoryBtn');
        this.resetAllAppDataBtn = document.getElementById('resetAllAppDataBtn');
        this.storageUsageText = document.getElementById('storageUsageText');
        this.restorePreviewModal = document.getElementById('restorePreviewModal');
        this.restorePreviewSummary = document.getElementById('restorePreviewSummary');
        this.closeRestoreModalBtn = document.getElementById('closeRestoreModalBtn');
        this.cancelRestoreBtn = document.getElementById('cancelRestoreBtn');
        this.confirmMergeRestoreBtn = document.getElementById('confirmMergeRestoreBtn');
        this.confirmReplaceRestoreBtn = document.getElementById('confirmReplaceRestoreBtn');
        this.resetAppDataModal = document.getElementById('resetAppDataModal');
        this.closeResetAppModalBtn = document.getElementById('closeResetAppModalBtn');
        this.cancelResetAppBtn = document.getElementById('cancelResetAppBtn');
        this.confirmResetAppBtn = document.getElementById('confirmResetAppBtn');
        this.setDarkThemeBtn = document.getElementById('setDarkThemeBtn');
        this.setLightThemeBtn = document.getElementById('setLightThemeBtn');
        this.setOledThemeBtn = document.getElementById('setOledThemeBtn');
        
        this.customModal = document.getElementById('customModal');
        this.openCustomModalBtn = document.getElementById('openCustomModalBtn');
        this.customTextInput = document.getElementById('customTextInput');
        this.saveCustomTextBtn = document.getElementById('saveCustomTextBtn');
        this.cancelCustomTextBtn = document.getElementById('cancelCustomTextBtn');
        this.closeCustomModalBtn = document.getElementById('closeCustomModalBtn');
        
        this.clearHistoryModal = document.getElementById('clearHistoryModal');
        this.confirmClearHistoryBtn = document.getElementById('confirmClearHistoryBtn');
        this.cancelClearHistoryBtn = document.getElementById('cancelClearHistoryBtn');
        this.closeClearModalBtn = document.getElementById('closeClearModalBtn');
        
        this.glassToast = document.getElementById('glassToast');
        this.toastMessage = document.getElementById('toastMessage');
    }
};

let caretRafId = null;

export function scheduleCaretUpdate() {
    if (caretRafId !== null) return;
    caretRafId = requestAnimationFrame(() => {
        caretRafId = null;
        updateCaret();
    });
}

export function displayTargetText() {
    if (!DOM.sentenceDisplay) return;
    DOM.sentenceDisplay.innerHTML = '';
    const frag = document.createDocumentFragment();
    const spans = new Array(engineState.targetText.length);
    
    for (let i = 0; i < engineState.targetText.length; i++) {
        const span = document.createElement('span');
        const char = engineState.targetText[i];
        span.textContent = char;
        if (char === ' ') {
            span.classList.add('space');
        }
        if (i === 0) {
            span.classList.add('current');
        }
        spans[i] = span;
        frag.appendChild(span);
    }
    
    engineState.charSpans = spans;
    DOM.sentenceDisplay.appendChild(frag);
    scheduleCaretUpdate();
}

export function updateCaret() {
    if (!DOM.liquidCaret || !DOM.sentenceDisplay || !DOM.typingSurface) return;
    
    const spans = engineState.charSpans;
    const currentSpan = spans[engineState.currentCharIndex] || DOM.sentenceDisplay.querySelector('span.current');
    const surfaceRect = DOM.typingSurface.getBoundingClientRect();
    const displayRect = DOM.sentenceDisplay.getBoundingClientRect();
    
    if (currentSpan) {
        // Auto-scroll first so getBoundingClientRect() reflects the post-scroll position
        if (engineConfig.autoScroll) {
            const preRect = currentSpan.getBoundingClientRect();
            const currentTopOffset = preRect.top - displayRect.top;
            const lineHeight = preRect.height || 36;
            if (currentTopOffset > lineHeight * 1.5) {
                DOM.sentenceDisplay.scrollTop += Math.round(currentTopOffset - lineHeight);
            } else if (currentTopOffset < 0) {
                DOM.sentenceDisplay.scrollTop = Math.max(0, DOM.sentenceDisplay.scrollTop + currentTopOffset);
            }
        }

        const spanRect = currentSpan.getBoundingClientRect();
        const left = spanRect.left - surfaceRect.left;
        const top = spanRect.top - surfaceRect.top;

        DOM.liquidCaret.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        DOM.liquidCaret.style.height = `${spanRect.height}px`;
        DOM.liquidCaret.style.opacity = '1';
    } else if (spans.length > 0) {
        const lastSpan = spans[spans.length - 1];
        const lastRect = lastSpan.getBoundingClientRect();
        const left = lastRect.right - surfaceRect.left;
        const top = lastRect.top - surfaceRect.top;
        DOM.liquidCaret.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        DOM.liquidCaret.style.height = `${lastRect.height}px`;
    }
}

export function appendMoreWords(count = 20) {
    const additionalWords = ' ' + generateWords(count, engineConfig.difficulty, engineConfig.includePunctuation, engineConfig.includeNumbers);
    const startIndex = engineState.targetText.length;
    engineState.targetText += additionalWords;
    
    const frag = document.createDocumentFragment();
    for (let i = startIndex; i < engineState.targetText.length; i++) {
        const char = engineState.targetText[i];
        const span = document.createElement('span');
        span.textContent = char;
        if (char === ' ') {
            span.classList.add('space');
        }
        engineState.charSpans.push(span);
        frag.appendChild(span);
    }
    if (DOM.sentenceDisplay) {
        DOM.sentenceDisplay.appendChild(frag);
    }
}

export function createParticles() {
    if (!DOM.bgAnimation) return;
    DOM.bgAnimation.innerHTML = '';
    for (let i = 0; i < 18; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = Math.random() * 10 + 8 + 's';
        DOM.bgAnimation.appendChild(particle);
    }
}

export function updatePersonalRecordsUI() {
    const allHistory = getHistory();
    const filtered = filterHistoryRecords(allHistory, historyFilterState);
    const stats = computeHistoryStats(allHistory);

    if (DOM.recordBestWpm) DOM.recordBestWpm.innerHTML = `${escapeHtml(stats.bestWpm)} <small>WPM</small>`;
    if (DOM.recordAvgWpm) DOM.recordAvgWpm.innerHTML = `${escapeHtml(stats.avgWpm)} <small>WPM</small>`;
    if (DOM.recordRecentAvgWpm) DOM.recordRecentAvgWpm.innerHTML = `${escapeHtml(stats.recentAvgWpm)} <small>WPM</small>`;
    if (DOM.recordBestAccuracy) DOM.recordBestAccuracy.textContent = `${escapeHtml(stats.bestAccuracy)}%`;
    if (DOM.recordTotalTests) DOM.recordTotalTests.textContent = `${escapeHtml(stats.count)}`;

    if (DOM.recordTrend) {
        DOM.recordTrend.classList.remove('text-correct', 'text-error');
        if (stats.improvementDelta === null) {
            DOM.recordTrend.textContent = '—';
        } else {
            const sign = stats.improvementDelta > 0 ? '+' : '';
            DOM.recordTrend.textContent = `${sign}${stats.improvementDelta} WPM`;
            if (stats.improvementDelta > 0) DOM.recordTrend.classList.add('text-correct');
            else if (stats.improvementDelta < 0) DOM.recordTrend.classList.add('text-error');
        }
    }

    if (DOM.historyTableBody) {
        if (allHistory.length === 0) {
            DOM.historyTableBody.innerHTML = `<tr><td colspan="7" class="empty-table">No tests recorded yet. Complete a test above to unlock analytics!</td></tr>`;
        } else if (filtered.length === 0) {
            DOM.historyTableBody.innerHTML = `<tr><td colspan="7" class="empty-table">No tests match the selected mode/difficulty filters.</td></tr>`;
        } else {
            DOM.historyTableBody.innerHTML = '';
            filtered.forEach((entry, i) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>#${i + 1}</td>
                    <td>${escapeHtml(entry.date)}</td>
                    <td><span class="shortcut-tag">${escapeHtml((entry.mode || 'time').toUpperCase())}</span></td>
                    <td>${escapeHtml((entry.difficulty || 'medium').toUpperCase())}</td>
                    <td style="font-weight:700; color:var(--text-primary);">${escapeHtml(entry.netWpm)} WPM</td>
                    <td>${escapeHtml(entry.accuracy)}%</td>
                    <td>${escapeHtml(entry.consistency || 100)}%</td>
                `;
                DOM.historyTableBody.appendChild(tr);
            });
        }
    }

    requestAnimationFrame(() => drawHistoryTrendChart(filtered));
}

export function syncModeUI(mode) {
    if (DOM.timeOptions) DOM.timeOptions.classList.toggle('active', mode === 'time');
    if (DOM.wordsOptions) DOM.wordsOptions.classList.toggle('active', mode === 'words');
    if (DOM.quoteOptions) DOM.quoteOptions.classList.toggle('active', mode === 'quote');
    if (DOM.customOptions) DOM.customOptions.classList.toggle('active', mode === 'custom');
}
