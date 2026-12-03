/**
 * FlashType — Typing Engine Core
 * Character validation, sound dispatch, state tracking, and test completion.
 */

import { engineConfig, engineState, resetEngineState } from './app-state.js';
import { generateTestContent } from './text-generator.js';
import {
    formatTime,
    calculateMetrics,
    calculateConsistency,
    computeElapsedMs,
    diffInput,
    evaluateTypedText
} from './metrics.js';
import { startTimer, stopTimer, resumeTest, setTestCompleteCallback } from './timer.js';
import {
    playCorrectSound,
    playSpaceSound,
    playBackspaceSound,
    playIncorrectSound,
    playCompleteSound
} from '../features/sound-engine.js';
import { flashVirtualKey, applyKeyboardHeatmap, updateExpectedKeyIndicator } from '../features/keyboard-visualizer.js';
import { drawWpmChart, renderMistypedBadges, updateStatsUI } from '../features/analytics.js';
import { saveTestRecord } from '../services/storage.js';
import { saveToLeaderboard, displayLeaderboard } from '../features/leaderboard.js';
import { recordMistakesToProfile, recordPracticeCompletion } from '../features/practice.js';
import { announceToScreenReader } from '../ui/notifications.js';
import {
    DOM,
    displayTargetText,
    appendMoreWords,
    scheduleCaretUpdate,
    updatePersonalRecordsUI
} from '../ui/rendering.js';

export function handleTyping(e) {
    if (engineState.isTestFinished) return;
    if (engineState.isComposing || (e && e.isComposing)) return;
    
    if (engineState.isPaused) {
        resumeTest();
    }
    
    let rawTyped = DOM.typingInput ? DOM.typingInput.value : '';
    
    if (!engineState.isTestActive) {
        if (rawTyped.length === 0) return;
        engineState.isTestActive = true;
        startTimer();
    }
    
    // Continuous replenishment in time mode before bounds & indexing
    if (engineConfig.mode === 'time') {
        if (engineState.targetText.length - rawTyped.length < 40) {
            appendMoreWords(25);
        }
    }
    
    const targetText = engineState.targetText;
    const prevTyped = engineState.currentInput;
    const prevLen = engineState.prevInputLength;
    
    // Manage bounds for words, quote, and custom modes
    let curTyped = rawTyped;
    if (engineConfig.mode !== 'time' && curTyped.length > targetText.length) {
        curTyped = curTyped.slice(0, targetText.length);
        if (DOM.typingInput) {
            DOM.typingInput.value = curTyped;
        }
    }
    
    // Compute minimal diff between previous and current input
    const { startIndex, removed, added } = diffInput(prevTyped, curTyped);
    
    // Track corrected errors for any removed characters that were previously incorrect
    if (removed.length > 0) {
        flashVirtualKey('backspace', true);
        playBackspaceSound();
        for (let i = 0; i < removed.length; i++) {
            const pos = startIndex + i;
            if (pos < targetText.length && removed[i] !== targetText[pos]) {
                engineState.correctedErrors++;
            }
        }
    }
    
    // Keystroke analysis & sound feedback for newly added characters
    if (added.length > 0) {
        const elapsedSec = Math.floor(computeElapsedMs(engineState) / 1000);
        for (let i = 0; i < added.length; i++) {
            engineState.totalKeystrokes++;
            const pos = startIndex + i;
            const charTyped = added[i];
            const expectedChar = targetText[pos];
            
            if (expectedChar !== undefined && charTyped === expectedChar) {
                engineState.correctKeystrokes++;
                flashVirtualKey(charTyped, true);
                if (charTyped === ' ') {
                    playSpaceSound();
                } else {
                    playCorrectSound();
                }
            } else {
                engineState.incorrectKeystrokes++;
                if (expectedChar === undefined) {
                    engineState.extraCharacters++;
                }
                flashVirtualKey(charTyped, false);
                playIncorrectSound();
                
                engineState.keyMistakes[charTyped] = (engineState.keyMistakes[charTyped] || 0) + 1;
                
                if (!engineState.errorSeconds.includes(elapsedSec)) {
                    engineState.errorSeconds.push(elapsedSec);
                }
            }
        }
    }
    
    const curLen = curTyped.length;
    engineState.currentInput = curTyped;
    engineState.prevInputLength = curLen;
    engineState.currentCharIndex = curLen;
    
    // Targeted O(1) DOM span updates (only touch changed indices + caret position)
    const spans = engineState.charSpans;
    if (spans && spans.length > 0) {
        if (prevLen < spans.length) {
            spans[prevLen].classList.remove('current');
        }
        
        const dirtyEnd = Math.min(spans.length, Math.max(prevLen, curLen));
        for (let i = startIndex; i < dirtyEnd; i++) {
            const span = spans[i];
            if (i < curLen) {
                if (curTyped[i] === targetText[i]) {
                    span.classList.add('correct');
                    span.classList.remove('incorrect');
                } else {
                    span.classList.add('incorrect');
                    span.classList.remove('correct');
                }
            } else {
                span.classList.remove('correct', 'incorrect');
            }
        }
        
        if (curLen < spans.length) {
            spans[curLen].classList.add('current');
        }
    }
    
    // Evaluate uncorrected errors & missed characters in pure memory
    const evalResult = evaluateTypedText(curTyped, targetText);
    engineState.uncorrectedErrors = evalResult.uncorrectedErrors;
    engineState.missedCharacters = evalResult.missedCharacters;
    
    updateStatsUI();
    updateExpectedKeyIndicator();
    scheduleCaretUpdate();
    
    // Mode completion check for words, quote, and custom modes
    if (engineConfig.mode !== 'time') {
        if (curLen >= targetText.length) {
            completeTest();
        }
    }
}

export function completeTest() {
    if (engineState.isTestFinished) return;
    
    engineState.endTime = performance.now();
    engineState.isTestActive = false;
    engineState.isTestFinished = true;
    engineState.isPaused = false;
    engineState.isComposing = false;
    
    document.body.classList.remove('typing-in-progress');
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'none';
    
    stopTimer();
    
    if (DOM.typingInput) DOM.typingInput.disabled = true;
    playCompleteSound();
    
    const { rawWpm, netWpm, accuracy, elapsedSeconds } = calculateMetrics();
    const consistency = calculateConsistency();
    
    if (engineState.timeSeries.length === 0 || engineState.timeSeries[engineState.timeSeries.length - 1].second < Math.floor(elapsedSeconds)) {
        engineState.timeSeries.push({
            second: Math.round(elapsedSeconds),
            netWpm,
            rawWpm,
            accuracy
        });
    }
    
    // Update Results Section
    if (DOM.finalWpm) DOM.finalWpm.textContent = netWpm;
    if (DOM.finalRawWpm) DOM.finalRawWpm.textContent = rawWpm;
    if (DOM.finalAccuracy) DOM.finalAccuracy.textContent = accuracy + '%';
    if (DOM.finalConsistency) DOM.finalConsistency.textContent = consistency + '%';
    if (DOM.finalTime) DOM.finalTime.textContent = formatTime(elapsedSeconds);
    if (DOM.finalCorrectChars) DOM.finalCorrectChars.textContent = engineState.correctKeystrokes;
    if (DOM.finalIncorrectChars) DOM.finalIncorrectChars.textContent = engineState.incorrectKeystrokes;
    if (DOM.finalExtraChars) DOM.finalExtraChars.textContent = engineState.extraCharacters;
    if (DOM.finalCorrectedErrors) DOM.finalCorrectedErrors.textContent = engineState.correctedErrors;
    if (DOM.finalUncorrectedErrors) DOM.finalUncorrectedErrors.textContent = engineState.uncorrectedErrors;
    
    renderMistypedBadges();
    applyKeyboardHeatmap();
    updateExpectedKeyIndicator();
    
    const resultRecord = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: engineConfig.mode,
        difficulty: engineConfig.difficulty,
        netWpm,
        rawWpm,
        accuracy,
        consistency,
        duration: Math.round(elapsedSeconds),
        correctChars: engineState.correctKeystrokes,
        errors: engineState.incorrectKeystrokes
    };
    
    saveToLeaderboard(netWpm, accuracy, engineConfig.difficulty, engineConfig.mode);
    saveTestRecord(resultRecord, () => {
        updatePersonalRecordsUI();
        displayLeaderboard();
    });
    recordMistakesToProfile(engineState.keyMistakes);
    if (engineState.activePractice) {
        recordPracticeCompletion(netWpm, accuracy);
    }
    announceToScreenReader(`Test completed. Net speed ${netWpm} words per minute, accuracy ${accuracy} percent.`);
    
    setTimeout(() => {
        if (DOM.resultsSection) {
            DOM.resultsSection.classList.add('show');
            DOM.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        requestAnimationFrame(drawWpmChart);
    }, 200);
}

export function resetStats() {
    stopTimer();
    resetEngineState();
    
    document.body.classList.remove('typing-in-progress');
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'none';
    
    if (engineConfig.mode === 'time') {
        if (DOM.timerDisplay) DOM.timerDisplay.textContent = formatTime(engineConfig.timeLimit);
    } else {
        if (DOM.timerDisplay) DOM.timerDisplay.textContent = '00:00';
    }
    
    if (DOM.wpmDisplay) DOM.wpmDisplay.textContent = '0';
    if (DOM.rawWpmDisplay) DOM.rawWpmDisplay.textContent = '0';
    if (DOM.accuracyDisplay) DOM.accuracyDisplay.textContent = '100%';
    if (DOM.errorsDisplay) DOM.errorsDisplay.textContent = '0';
    if (DOM.progressBar) DOM.progressBar.style.width = '0%';
    
    if (DOM.resultsSection) DOM.resultsSection.classList.remove('show');
    if (DOM.typingInput) {
        DOM.typingInput.value = '';
        DOM.typingInput.disabled = false;
        DOM.typingInput.focus();
    }
    if (DOM.sentenceDisplay) DOM.sentenceDisplay.scrollTop = 0;
    
    if (DOM.virtualKeyboard) {
        DOM.virtualKeyboard.querySelectorAll('.vk-key').forEach(k => {
            k.classList.remove('heat-1', 'heat-2', 'heat-3', 'heat-4', 'key-correct', 'key-incorrect');
        });
    }
    if (DOM.mistypedKeysBox) {
        DOM.mistypedKeysBox.style.display = 'none';
    }
    
    scheduleCaretUpdate();
}

export function initTest() {
    engineState.targetText = generateTestContent();
    resetStats();
    displayTargetText();
    updateExpectedKeyIndicator();
}

// Hook timer completion callback
setTestCompleteCallback(completeTest);
