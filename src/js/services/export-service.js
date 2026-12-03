/**
 * FlashType — Export & Share Service
 */

import { engineConfig, engineState } from '../core/app-state.js';
import { calculateMetrics, calculateConsistency } from '../core/metrics.js';
import { getHistory } from './storage.js';
import { showToast } from '../ui/notifications.js';
import { DOM } from '../ui/rendering.js';

export function exportData(content, fileName, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${fileName}! 📁`);
}

export function shareResult() {
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    const consistency = DOM.finalConsistency ? DOM.finalConsistency.textContent : '100%';
    const timeTaken = DOM.finalTime ? DOM.finalTime.textContent : '00:30';
    
    const shareData = {
        title: 'FlashType Test Result ⚡',
        text: `⚡ FlashType Performance:
🏆 Net Speed: ${netWpm} WPM
⚡ Raw Speed: ${rawWpm} WPM
🎯 Accuracy: ${accuracy}%
📊 Consistency: ${consistency}
⏱ Time: ${timeTaken}
Mode: ${engineConfig.mode.toUpperCase()} (${engineConfig.difficulty.toUpperCase()})
Type at the Speed of Thought.`
    };

    if (navigator.share) {
        navigator.share(shareData).catch((err) => {
            if (err && err.name === 'AbortError') {
                return;
            }
            copyShareText(shareData.text);
        });
    } else {
        copyShareText(shareData.text);
    }
}

export function copyShareText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast("Result copied to clipboard! 📋");
        }).catch(() => {
            showToast("Result ready to copy!");
        });
    } else {
        showToast("Result copied! 📋");
    }
}

export function exportResultAsCsv() {
    const history = getHistory();
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    const consistency = calculateConsistency();
    const duration = engineState.endTime && engineState.startTime 
        ? Math.round((engineState.endTime - engineState.startTime) / 1000)
        : (history[0] ? history[0].duration : 30);
        
    const csv = `Date,Mode,Difficulty,Net WPM,Raw WPM,Accuracy,Consistency,Duration (s),Correct Chars,Incorrect Chars\n"${new Date().toISOString()}","${engineConfig.mode}","${engineConfig.difficulty}",${netWpm},${rawWpm},${accuracy},${consistency},${duration},${engineState.correctKeystrokes},${engineState.incorrectKeystrokes}`;
    exportData(csv, `flashtype-result-${Date.now()}.csv`, 'text/csv');
}

export function exportResultAsJson() {
    const history = getHistory();
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    const consistency = calculateConsistency();
    const duration = engineState.endTime && engineState.startTime 
        ? Math.round((engineState.endTime - engineState.startTime) / 1000)
        : (history[0] ? history[0].duration : 30);

    const data = {
        platform: "FlashType",
        tagline: "Type at the Speed of Thought",
        timestamp: new Date().toISOString(),
        mode: engineConfig.mode,
        difficulty: engineConfig.difficulty,
        netWpm,
        rawWpm,
        accuracy,
        consistency,
        durationSeconds: duration,
        correctCharacters: engineState.correctKeystrokes,
        incorrectCharacters: engineState.incorrectKeystrokes,
        extraCharacters: engineState.extraCharacters,
        correctedErrors: engineState.correctedErrors,
        uncorrectedErrors: engineState.uncorrectedErrors,
        timeSeries: engineState.timeSeries,
        mistypedKeys: engineState.keyMistakes
    };
    exportData(JSON.stringify(data, null, 2), `flashtype-result-${Date.now()}.json`, 'application/json');
}

export function exportAllHistoryAsCsv() {
    const history = getHistory();
    if (history.length === 0) {
        showToast("No history to export!");
        return;
    }
    const headers = "Date,Time,Mode,Difficulty,Net WPM,Raw WPM,Accuracy,Consistency,Duration (s)\n";
    const rows = history.map(h => `"${h.date}","${h.time}","${h.mode}","${h.difficulty}",${h.netWpm},${h.rawWpm},${h.accuracy},${h.consistency || 100},${h.duration}`).join('\n');
    exportData(headers + rows, `flashtype-history-${Date.now()}.csv`, 'text/csv');
}
