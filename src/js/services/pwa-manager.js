/**
 * FlashType — PWA Installation, Offline Status & Update Manager
 */

import { engineState } from '../core/app-state.js';
import { showToast } from '../ui/notifications.js';

let deferredInstallPrompt = null;
let waitingWorker = null;
let refreshing = false;

export function initPwa() {
    const installBtn = document.getElementById('installAppBtn');
    const updateBanner = document.getElementById('pwaUpdateBanner');
    const updateNowBtn = document.getElementById('pwaUpdateNowBtn');
    const updateDismissBtn = document.getElementById('pwaUpdateDismissBtn');

    // 1. Install Prompt Handling (only shown when browser fires beforeinstallprompt)
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        if (installBtn) {
            installBtn.style.display = 'inline-flex';
        }
    });

    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (!deferredInstallPrompt) return;
            try {
                deferredInstallPrompt.prompt();
                const choice = await deferredInstallPrompt.userChoice;
                if (choice && choice.outcome === 'accepted') {
                    installBtn.style.display = 'none';
                }
            } catch {}
            deferredInstallPrompt = null;
        });
    }

    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        if (installBtn) installBtn.style.display = 'none';
        showToast('FlashType installed on your device!');
    });

    // 2. Offline / Online Awareness
    window.addEventListener('offline', () => {
        showToast('Offline mode — FlashType continues working locally.');
    });
    window.addEventListener('online', () => {
        showToast('Back online.');
    });

    // 3. Service Worker Registration & Safe Update Flow
    if (!('serviceWorker' in navigator)) return;

    const showUpdatePromptSafely = () => {
        if (!updateBanner || !waitingWorker) return;
        // Avoid interrupting an active typing test
        if (engineState.isTestActive && !engineState.isTestFinished) {
            setTimeout(showUpdatePromptSafely, 1500);
            return;
        }
        updateBanner.style.display = 'flex';
    };

    if (updateNowBtn) {
        updateNowBtn.addEventListener('click', () => {
            if (waitingWorker) {
                waitingWorker.postMessage({ type: 'SKIP_WAITING' });
            }
            if (updateBanner) updateBanner.style.display = 'none';
        });
    }

    if (updateDismissBtn) {
        updateDismissBtn.addEventListener('click', () => {
            if (updateBanner) updateBanner.style.display = 'none';
        });
    }

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
    });

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' })
            .then((reg) => {
                if (reg.waiting && navigator.serviceWorker.controller) {
                    waitingWorker = reg.waiting;
                    showUpdatePromptSafely();
                }

                reg.addEventListener('updatefound', () => {
                    const installing = reg.installing;
                    if (!installing) return;
                    installing.addEventListener('statechange', () => {
                        if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                            waitingWorker = installing;
                            showUpdatePromptSafely();
                        }
                    });
                });
            })
            .catch((err) => {
                console.warn('ServiceWorker registration skipped:', err);
            });
    });
}
