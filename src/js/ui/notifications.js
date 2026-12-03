/**
 * FlashType — Toast Notifications & Screen Reader Announcements
 */

import { DOM } from './rendering.js';

let toastTimeout = null;

export function announceToScreenReader(message) {
    const region = document.getElementById('srAnnouncements');
    if (!region) return;
    region.textContent = message;
}

export function showToast(message) {
    if (!DOM.glassToast || !DOM.toastMessage) return;
    DOM.toastMessage.textContent = message;
    DOM.glassToast.classList.add('show');
    
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        DOM.glassToast.classList.remove('show');
    }, 2800);
}
