/**
 * FlashType — Timer Engine
 */

import { engineConfig, engineState } from './app-state.js';
import { formatTime, calculateMetrics, computeElapsedMs } from './metrics.js';
import { DOM } from '../ui/rendering.js';
import { updateStatsUI } from '../features/analytics.js';

let onTestCompleteCallback = null;

export function setTestCompleteCallback(cb) {
    onTestCompleteCallback = cb;
}

export function startTimer() {
    if (engineState.timerInterval) {
        clearInterval(engineState.timerInterval);
    }
    
    engineState.startTime = performance.now();
    engineState.timeSeries = [{ second: 0, netWpm: 0, rawWpm: 0, accuracy: 100 }];
    engineState.errorSeconds = [];
    engineState.lastSampleSecond = 0;
    engineState.timerInterval = setInterval(handleTimerTick, 100);
    
    document.body.classList.add('typing-in-progress');
}

export function handleTimerTick() {
    if (!engineState.isTestActive || engineState.isPaused || engineState.isTestFinished) return;
    
    const elapsedSeconds = computeElapsedMs(engineState) / 1000;
    const wholeSecond = Math.floor(elapsedSeconds);
    
    // Sample live metrics once every second for the WPM graph
    if (wholeSecond > engineState.lastSampleSecond) {
        const { netWpm, rawWpm, accuracy } = calculateMetrics();
        engineState.timeSeries.push({
            second: wholeSecond,
            netWpm,
            rawWpm,
            accuracy
        });
        engineState.lastSampleSecond = wholeSecond;
    }
    
    if (engineConfig.mode === 'time') {
        const remainingSeconds = Math.max(0, Math.ceil(engineConfig.timeLimit - elapsedSeconds));
        if (DOM.timerDisplay) DOM.timerDisplay.textContent = formatTime(remainingSeconds);
        
        const progress = Math.min(100, (elapsedSeconds / engineConfig.timeLimit) * 100);
        if (DOM.progressBar) DOM.progressBar.style.width = progress + '%';
        
        if (remainingSeconds <= 0) {
            if (typeof onTestCompleteCallback === 'function') {
                onTestCompleteCallback();
            }
            return;
        }
    } else {
        if (DOM.timerDisplay) DOM.timerDisplay.textContent = formatTime(elapsedSeconds);
        
        const progress = engineState.targetText.length > 0
            ? Math.min(100, (engineState.currentInput.length / engineState.targetText.length) * 100)
            : 0;
        if (DOM.progressBar) DOM.progressBar.style.width = progress + '%';
    }
    
    updateStatsUI();
}

export function pauseTest() {
    if (!engineState.isTestActive || engineState.isTestFinished || engineState.isPaused) return;
    engineState.isPaused = true;
    engineState.pausedAt = performance.now();
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'inline-flex';
}

export function resumeTest() {
    if (!engineState.isTestActive || !engineState.isPaused || engineState.isTestFinished) return;
    const pauseDuration = Math.max(0, performance.now() - engineState.pausedAt);
    engineState.startTime += pauseDuration;
    engineState.isPaused = false;
    engineState.pausedAt = null;
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'none';
    handleTimerTick();
}

export function stopTimer() {
    if (engineState.timerInterval) {
        clearInterval(engineState.timerInterval);
        engineState.timerInterval = null;
    }
}
