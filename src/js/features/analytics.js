/**
 * FlashType — Analytics & Canvas Chart Rendering
 */

import { engineState } from '../core/app-state.js';
import { calculateMetrics } from '../core/metrics.js';
import { DOM } from '../ui/rendering.js';
import { escapeHtml, getHistory } from '../services/storage.js';
import {
    analyzeTypingErrors,
    computeSessionComparison,
    computeHistoryStats
} from './analytics-math.js';

export function updateBackgroundSpeed(wpm) {
    const particles = document.querySelectorAll('.particle');
    const speed = Math.max(8, 20 - (wpm / 10));
    particles.forEach(particle => {
        particle.style.animationDuration = speed + 's';
    });
}

export function updateStatsUI() {
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    
    if (DOM.wpmDisplay) DOM.wpmDisplay.textContent = netWpm;
    if (DOM.rawWpmDisplay) DOM.rawWpmDisplay.textContent = rawWpm;
    if (DOM.accuracyDisplay) DOM.accuracyDisplay.textContent = accuracy + '%';
    if (DOM.errorsDisplay) DOM.errorsDisplay.textContent = `${engineState.uncorrectedErrors}`;
}

function getChartPalette() {
    const isLight = document.body.classList.contains('light-theme');
    const styles = getComputedStyle(document.body);
    const accent = styles.getPropertyValue('--accent-primary').trim() || (isLight ? '#059669' : '#10b981');
    const error = styles.getPropertyValue('--error-color').trim() || (isLight ? '#e11d48' : '#f43f5e');

    return {
        isLight,
        accent,
        accentArea: isLight ? 'rgba(5, 150, 105, 0.12)' : 'rgba(16, 185, 129, 0.16)',
        raw: isLight ? '#64748b' : '#94a3b8',
        accuracy: isLight ? '#d97706' : '#fbbf24',
        error,
        grid: isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.07)',
        label: isLight ? '#475569' : '#94a3b8'
    };
}

function prepareCanvas(canvas, heightRatio = 0.31, minH = 160, maxH = 230) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const clientW = rect.width || (canvas.parentElement ? canvas.parentElement.clientWidth : 760) || 760;
    const clientH = Math.min(maxH, Math.max(minH, Math.round(clientW * heightRatio)));

    const targetW = Math.round(clientW * dpr);
    const targetH = Math.round(clientH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, clientW, clientH);

    return { ctx, width: clientW, height: clientH };
}

/**
 * Renders the session WPM, Raw WPM, Accuracy %, and Error Markers chart.
 */
export function drawWpmChart() {
    const canvas = DOM.wpmChartCanvas;
    if (!canvas) return;

    const { ctx, width, height } = prepareCanvas(canvas, 0.31, 165, 230);
    const palette = getChartPalette();

    let data = engineState.timeSeries;
    if (!data || data.length < 2) {
        data = [
            { second: 0, netWpm: 0, rawWpm: 0, accuracy: 100 },
            { second: 1, netWpm: 0, rawWpm: 0, accuracy: 100 }
        ];
    }

    const padLeft = 38;
    const padRight = 38;
    const padTop = 18;
    const padBottom = 28;
    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);

    const allWpm = data.flatMap(d => [Number(d.netWpm) || 0, Number(d.rawWpm) || 0]);
    const maxVal = Math.max(60, Math.ceil(Math.max(...allWpm) / 20) * 20);
    const maxSec = Math.max(1, data[data.length - 1].second);

    ctx.strokeStyle = palette.grid;
    ctx.fillStyle = palette.label;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.lineWidth = 1;

    // Y-axis grid lines (Left: WPM, Right: Accuracy %)
    const ySteps = 4;
    for (let i = 0; i <= ySteps; i++) {
        const val = Math.round((maxVal / ySteps) * i);
        const accVal = Math.round((100 / ySteps) * i);
        const y = padTop + plotH - (val / maxVal) * plotH;

        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();

        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(val, padLeft - 7, y);

        ctx.textAlign = 'left';
        ctx.fillText(`${accVal}%`, width - padRight + 6, y);
    }

    // X-axis time marks
    const xStepCount = Math.min(data.length, 6);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i < xStepCount; i++) {
        const idx = Math.floor((data.length - 1) * (i / Math.max(1, xStepCount - 1)));
        const sec = data[idx].second;
        const x = padLeft + (sec / maxSec) * plotW;
        ctx.fillText(`${sec}s`, x, height - padBottom + 8);
    }

    const getX = (sec) => padLeft + (sec / maxSec) * plotW;
    const getY = (wpm) => padTop + plotH - ((Number(wpm) || 0) / maxVal) * plotH;
    const getAccY = (acc) => padTop + plotH - (Math.max(0, Math.min(100, Number(acc ?? 100))) / 100) * plotH;

    // 1. Accuracy % Line (Dotted)
    ctx.beginPath();
    ctx.strokeStyle = palette.accuracy;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([2, 3]);
    data.forEach((pt, i) => {
        const x = getX(pt.second);
        const y = getAccY(pt.accuracy);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Raw WPM Line (Dashed)
    ctx.beginPath();
    ctx.strokeStyle = palette.raw;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 4]);
    data.forEach((pt, i) => {
        const x = getX(pt.second);
        const y = getY(pt.rawWpm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. Net WPM Area Gradient & Line
    const gradient = ctx.createLinearGradient(0, padTop, 0, height - padBottom);
    gradient.addColorStop(0, palette.accentArea);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.beginPath();
    data.forEach((pt, i) => {
        const x = getX(pt.second);
        const y = getY(pt.netWpm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.lineTo(getX(data[data.length - 1].second), height - padBottom);
    ctx.lineTo(getX(data[0].second), height - padBottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2.4;
    data.forEach((pt, i) => {
        const x = getX(pt.second);
        const y = getY(pt.netWpm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Downsample point dots for long sessions
    const dotStep = data.length > 45 ? Math.ceil(data.length / 45) : 1;
    data.forEach((pt, i) => {
        if (i % dotStep !== 0 && i !== data.length - 1) return;
        const x = getX(pt.second);
        const y = getY(pt.netWpm);
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = palette.accent;
        ctx.fill();
    });

    // 4. Error Markers on Timeline
    engineState.errorSeconds.forEach(sec => {
        const x = getX(sec);
        const y = height - padBottom - 6;
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = palette.error;
        ctx.fill();
    });
}

/**
 * Renders the Historical WPM & Accuracy Trend chart across stored records.
 * Records passed in newest-first order are plotted chronologically (oldest -> newest).
 */
export function drawHistoryTrendChart(records = []) {
    const canvas = DOM.historyTrendCanvas;
    if (!canvas) return;

    const { ctx, width, height } = prepareCanvas(canvas, 0.27, 150, 210);
    const palette = getChartPalette();

    if (!records || records.length === 0) {
        ctx.fillStyle = palette.label;
        ctx.font = '12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Complete at least one test to view your historical WPM trend.', width / 2, height / 2);
        return;
    }

    // Chronological order (oldest -> newest)
    const chrono = [...records].reverse();
    const stats = computeHistoryStats(records);

    const padLeft = 38;
    const padRight = 38;
    const padTop = 18;
    const padBottom = 26;
    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);

    const maxWpm = Math.max(60, Math.ceil(Math.max(...chrono.map(r => Number(r.netWpm) || 0)) / 20) * 20);

    ctx.strokeStyle = palette.grid;
    ctx.fillStyle = palette.label;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.lineWidth = 1;

    const ySteps = 4;
    for (let i = 0; i <= ySteps; i++) {
        const val = Math.round((maxWpm / ySteps) * i);
        const accVal = Math.round((100 / ySteps) * i);
        const y = padTop + plotH - (val / maxWpm) * plotH;

        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();

        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(val, padLeft - 7, y);

        ctx.textAlign = 'left';
        ctx.fillText(`${accVal}%`, width - padRight + 6, y);
    }

    const getX = (idx) => {
        if (chrono.length === 1) return padLeft + plotW / 2;
        return padLeft + (idx / (chrono.length - 1)) * plotW;
    };
    const getWpmY = (wpm) => padTop + plotH - ((Number(wpm) || 0) / maxWpm) * plotH;
    const getAccY = (acc) => padTop + plotH - (Math.max(0, Math.min(100, Number(acc) || 0)) / 100) * plotH;

    // Average WPM reference line
    if (stats.avgWpm > 0) {
        const avgY = getWpmY(stats.avgWpm);
        ctx.beginPath();
        ctx.strokeStyle = palette.raw;
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.moveTo(padLeft, avgY);
        ctx.lineTo(width - padRight, avgY);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // X-axis labels (downsampled for large datasets)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const maxLabels = width < 480 ? 4 : 6;
    const labelCount = Math.min(chrono.length, maxLabels);
    for (let i = 0; i < labelCount; i++) {
        const idx = labelCount === 1
            ? 0
            : Math.round((chrono.length - 1) * (i / (labelCount - 1)));
        const x = getX(idx);
        ctx.fillText(`#${idx + 1}`, x, height - padBottom + 7);
    }

    if (chrono.length >= 2) {
        // Accuracy % line
        ctx.beginPath();
        ctx.strokeStyle = palette.accuracy;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([2, 3]);
        chrono.forEach((r, i) => {
            const x = getX(i);
            const y = getAccY(r.accuracy);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Net WPM line
        ctx.beginPath();
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 2.4;
        chrono.forEach((r, i) => {
            const x = getX(i);
            const y = getWpmY(r.netWpm);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
    }

    // Data point markers
    const dotStep = chrono.length > 35 ? Math.ceil(chrono.length / 35) : 1;
    chrono.forEach((r, i) => {
        if (i % dotStep !== 0 && i !== chrono.length - 1) return;
        const x = getX(i);
        const y = getWpmY(r.netWpm);
        ctx.beginPath();
        ctx.arc(x, y, chrono.length === 1 ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = palette.accent;
        ctx.fill();
    });
}

export function renderMistypedBadges() {
    if (!DOM.mistypedKeysBox || !DOM.mistypedBadges) return;

    const analysis = analyzeTypingErrors(
        engineState.keyMistakes,
        engineState.totalKeystrokes,
        engineState.incorrectKeystrokes,
        engineState.timeSeries
    );

    if (DOM.sessionErrorRate) {
        DOM.sessionErrorRate.textContent = `${analysis.errorRatePct}%`;
    }
    if (DOM.sessionFluctuation) {
        DOM.sessionFluctuation.textContent = analysis.fluctuation.maxWpm > 0
            ? `${analysis.fluctuation.minWpm}–${analysis.fluctuation.maxWpm} WPM`
            : '—';
    }
    if (DOM.weakGroupsBadges) {
        DOM.weakGroupsBadges.innerHTML = '';
        if (analysis.weakGroups.length === 0) {
            DOM.weakGroupsBadges.innerHTML = '<span class="analysis-empty-tag">None (100% clean)</span>';
        } else {
            analysis.weakGroups.forEach(g => {
                const span = document.createElement('span');
                span.className = 'analysis-group-badge';
                span.textContent = `${g.group}: ${g.count} (${g.sharePct}%)`;
                DOM.weakGroupsBadges.appendChild(span);
            });
        }
    }

    if (analysis.topMistyped.length === 0) {
        DOM.mistypedKeysBox.style.display = 'none';
    } else {
        DOM.mistypedBadges.innerHTML = '';
        analysis.topMistyped.forEach(({ key, count, sharePct }) => {
            const badge = document.createElement('span');
            badge.classList.add('mistyped-badge');
            const displayKey = key === ' ' ? 'SPACE' : escapeHtml(key.toUpperCase());
            badge.textContent = `${displayKey} (${count}× · ${sharePct}%)`;
            DOM.mistypedBadges.appendChild(badge);
        });
        DOM.mistypedKeysBox.style.display = 'flex';
    }

    renderSessionComparison();
}

export function renderSessionComparison() {
    if (!DOM.sessionComparisonBar) return;
    const history = getHistory();
    // Exclude the just-saved record at index 0 if it matches current test, or compare against prior records
    const prior = history.length > 1 ? history.slice(1) : [];
    const { netWpm, accuracy } = calculateMetrics();
    const cmp = computeSessionComparison(netWpm, accuracy, prior);

    if (!cmp.hasPrior) {
        DOM.sessionComparisonBar.textContent = 'First recorded session — complete more tests to track comparison & trends.';
        return;
    }

    const avgSign = cmp.deltaFromAvg >= 0 ? '+' : '';
    const bestLabel = cmp.isNewPersonalBest
        ? 'New Personal Best!'
        : `${cmp.deltaFromBest} vs Best (${cmp.priorBestWpm} WPM)`;

    DOM.sessionComparisonBar.innerHTML = `
        <span class="cmp-pill ${cmp.deltaFromAvg >= 0 ? 'cmp-pos' : 'cmp-neg'}">${avgSign}${cmp.deltaFromAvg} WPM vs Avg (${cmp.priorAvgWpm})</span>
        <span class="cmp-pill ${cmp.isNewPersonalBest ? 'cmp-best' : ''}">${escapeHtml(bestLabel)}</span>
    `;
}
