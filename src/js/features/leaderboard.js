/**
 * FlashType — Leaderboard System
 */

import { STORAGE_KEYS, safeGetStorage, safeSetStorage, escapeHtml } from '../services/storage.js';
import { DOM } from '../ui/rendering.js';

export let currentLeaderboardFilter = 'all';

export function setLeaderboardFilter(filter) {
    currentLeaderboardFilter = filter;
    displayLeaderboard();
}

export function saveToLeaderboard(wpm, accuracy, difficulty, mode) {
    let leaderboard = safeGetStorage(STORAGE_KEYS.LEADERBOARD, []);
    
    const entry = {
        id: Date.now(),
        wpm: Number(wpm) || 0,
        accuracy: Number(accuracy) || 0,
        difficulty: String(difficulty || 'medium'),
        mode: String(mode || 'time'),
        date: new Date().toLocaleDateString()
    };
    
    leaderboard.push(entry);
    leaderboard.sort((a, b) => b.wpm - a.wpm);
    leaderboard = leaderboard.slice(0, 20);
    
    safeSetStorage(STORAGE_KEYS.LEADERBOARD, leaderboard);
}

export function displayLeaderboard() {
    if (!DOM.leaderboardList) return;
    
    let leaderboard = safeGetStorage(STORAGE_KEYS.LEADERBOARD, []);
    
    if (currentLeaderboardFilter !== 'all') {
        leaderboard = leaderboard.filter(e => e.difficulty === currentLeaderboardFilter);
    }
    
    leaderboard = leaderboard.slice(0, 10);
    
    if (leaderboard.length === 0) {
        DOM.leaderboardList.innerHTML = '<li class="leaderboard-item"><span>No records yet for this difficulty</span></li>';
        return;
    }
    
    DOM.leaderboardList.innerHTML = '';
    leaderboard.forEach((entry, index) => {
        const li = document.createElement('li');
        li.classList.add('leaderboard-item');
        const modeLabel = entry.mode ? `[${escapeHtml(entry.mode.toUpperCase())}] ` : '';
        li.innerHTML = `
            <span class="leaderboard-rank">#${index + 1}</span>
            <span>${modeLabel}${escapeHtml(entry.difficulty.toUpperCase())} — ${escapeHtml(entry.date)}</span>
            <span class="leaderboard-score">${escapeHtml(entry.wpm)} WPM (${escapeHtml(entry.accuracy)}%)</span>
        `;
        DOM.leaderboardList.appendChild(li);
    });
}
