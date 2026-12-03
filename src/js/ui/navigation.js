/**
 * FlashType — Navigation Manager
 */

import { DOM } from './rendering.js';

export function setActiveNavTab(activeBtn) {
    [DOM.navTestBtn, DOM.navPracticeBtn, DOM.navStatsBtn, DOM.navLeaderboardBtn].forEach(btn => {
        if (btn) btn.classList.remove('active');
    });
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}
