/**
 * FlashType — Event Bindings & User Interactions
 */

import { engineConfig, engineState } from '../core/app-state.js';
import { handleTyping, initTest } from '../core/typing-engine.js';
import { resumeTest, pauseTest } from '../core/timer.js';
import { shareResult, exportResultAsCsv, exportResultAsJson, exportAllHistoryAsCsv } from '../services/export-service.js';
import { clearAllHistory, resetAllApplicationData, getStorageUsageBytes, escapeHtml } from '../services/storage.js';
import { toggleTheme, setTheme } from '../settings/theme-manager.js';
import {
    setFontSize,
    setFontFamily,
    setCaretStyle,
    setVirtualKeyboardVisible,
    setKeyboardMode,
    setKeyboardSize,
    setKeyboardHighlightExpected,
    setAccent,
    setLineHeight,
    setFontWeight,
    setTypingHighlight,
    setAutoScroll,
    setPauseOnBlur,
    setFocusDimming,
    setAnimationIntensity,
    setReducedMotion,
    setDisableDecorativeEffects,
    setDefaultMode,
    setDefaultTimeLimit,
    setDefaultDifficulty,
    resetAllSettings,
    syncAllSettingsUI
} from '../settings/settings-manager.js';
import { exportData } from '../services/export-service.js';
import { createFullBackup, createSettingsBackup, applyValidatedBackup } from '../services/backup-service.js';
import { parseAndValidateBackup } from '../services/backup-schema.js';
import { renderPracticeHub } from '../features/practice.js';
import {
    handlePhysicalKeyDown,
    handlePhysicalKeyUp,
    clearAllPressedKeys
} from '../features/keyboard-visualizer.js';
import { setLeaderboardFilter, displayLeaderboard } from '../features/leaderboard.js';
import {
    openPracticeHub,
    closePracticeHub,
    exitPracticeMode,
    setSelectedPracticeMode,
    startAdaptiveWeakKeyPractice
} from '../features/practice.js';
import { showToast } from './notifications.js';
import { openModal, closeModal } from './modals.js';
import { DOM, updateCaret, syncModeUI, updatePersonalRecordsUI, setHistoryFilter, getFilteredHistory } from './rendering.js';
import {
    unlockAudio,
    SOUND_PROFILES,
    preloadProfileSamples,
    setMasterVolume,
    stopPreview,
    previewSoundProfile,
    saveSoundSettings,
    playEnterSound,
    playKeyReleaseSound
} from '../features/sound-engine.js';
import { cleanCustomText } from '../core/text-generator.js';
import { drawWpmChart, drawHistoryTrendChart } from '../features/analytics.js';

export function setupEventListeners() {
    // Focus surface clicks on typingInput
    if (DOM.typingSurface) {
        DOM.typingSurface.addEventListener('click', () => {
            if (DOM.typingInput) DOM.typingInput.focus();
            if (engineState.isPaused) {
                resumeTest();
            }
        });
    }
    
    if (DOM.typingInput) {
        DOM.typingInput.addEventListener('focus', () => {
            if (DOM.typingSurface) DOM.typingSurface.classList.add('is-focused');
            if (engineState.isPaused) {
                resumeTest();
            }
        });
        
        DOM.typingInput.addEventListener('blur', () => {
            if (DOM.typingSurface) DOM.typingSurface.classList.remove('is-focused');
            clearAllPressedKeys();
            if (engineConfig.pauseOnBlur && engineState.isTestActive && !engineState.isTestFinished) {
                pauseTest();
            }
        });
        
        DOM.typingInput.addEventListener('input', handleTyping);
        
        // IME & dead-key composition handling
        DOM.typingInput.addEventListener('compositionstart', () => {
            engineState.isComposing = true;
        });
        DOM.typingInput.addEventListener('compositionend', () => {
            engineState.isComposing = false;
            handleTyping();
        });
        
        // Prevent Enter newlines and cursor desync keys in hidden textarea
        DOM.typingInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                if (!e.repeat && !engineState.isTestFinished) {
                    playEnterSound();
                }
            } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
                e.preventDefault();
            }
        });
        
        // Subtle upstroke release sound
        DOM.typingInput.addEventListener('keyup', (e) => {
            if (engineState.isTestFinished || e.isComposing || engineState.isComposing) return;
            if (e.key.length === 1 || e.key === 'Backspace' || e.key === ' ') {
                playKeyReleaseSound();
            }
        });
        
        // Anti-cheat (Preserved)
        DOM.typingInput.addEventListener('paste', e => e.preventDefault());
        DOM.typingInput.addEventListener('contextmenu', e => e.preventDefault());
    }
    
    // Pause automatically and clear pressed keys if user switches browser tabs or loses window focus
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearAllPressedKeys();
            if (engineConfig.pauseOnBlur && engineState.isTestActive && !engineState.isTestFinished) {
                pauseTest();
            }
        }
    });

    window.addEventListener('blur', () => {
        clearAllPressedKeys();
    });

    // Live Keyboard Visualizer physical key detection (non-blocking, scoped to FlashType)
    document.addEventListener('keydown', (e) => {
        if (e.target === DOM.customTextInput) return;
        handlePhysicalKeyDown(e);
    });

    document.addEventListener('keyup', (e) => {
        if (e.target === DOM.customTextInput) return;
        handlePhysicalKeyUp(e);
    });
    
    if (DOM.restartBtn) {
        DOM.restartBtn.addEventListener('click', initTest);
    }
    if (DOM.resultsRestartBtn) {
        DOM.resultsRestartBtn.addEventListener('click', () => {
            initTest();
            if (DOM.typingSurface) {
                DOM.typingSurface.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
    
    // Share & Export
    if (DOM.shareResultBtn) DOM.shareResultBtn.addEventListener('click', shareResult);
    if (DOM.exportResultCsvBtn) DOM.exportResultCsvBtn.addEventListener('click', exportResultAsCsv);
    if (DOM.exportResultJsonBtn) DOM.exportResultJsonBtn.addEventListener('click', exportResultAsJson);
    if (DOM.exportAllHistoryBtn) DOM.exportAllHistoryBtn.addEventListener('click', exportAllHistoryAsCsv);
    
    // Clear History Modals
    if (DOM.clearHistoryBtn) {
        DOM.clearHistoryBtn.addEventListener('click', () => {
            if (DOM.clearHistoryModal) DOM.clearHistoryModal.style.display = 'flex';
        });
    }
    if (DOM.cancelClearHistoryBtn) {
        DOM.cancelClearHistoryBtn.addEventListener('click', () => {
            if (DOM.clearHistoryModal) DOM.clearHistoryModal.style.display = 'none';
        });
    }
    if (DOM.closeClearModalBtn) {
        DOM.closeClearModalBtn.addEventListener('click', () => {
            if (DOM.clearHistoryModal) DOM.clearHistoryModal.style.display = 'none';
        });
    }
    if (DOM.confirmClearHistoryBtn) {
        DOM.confirmClearHistoryBtn.addEventListener('click', () => {
            if (DOM.clearHistoryModal) DOM.clearHistoryModal.style.display = 'none';
            clearAllHistory(() => {
                updatePersonalRecordsUI();
                displayLeaderboard();
                showToast("Personal records & history cleared! 🗑️");
            });
        });
    }
    
    // Theme toggle
    if (DOM.themeToggle) {
        DOM.themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Virtual Keyboard toggles
    if (DOM.toggleKeyboardQuickBtn) {
        DOM.toggleKeyboardQuickBtn.addEventListener('click', () => {
            setVirtualKeyboardVisible(!engineConfig.showKeyboard);
        });
    }
    if (DOM.closeKeyboardBtn) {
        DOM.closeKeyboardBtn.addEventListener('click', () => {
            setVirtualKeyboardVisible(false);
        });
    }
    if (DOM.settingKeyboardToggle) {
        DOM.settingKeyboardToggle.addEventListener('click', () => {
            setVirtualKeyboardVisible(!engineConfig.showKeyboard);
        });
    }
    if (DOM.keyboardModeBtns) {
        DOM.keyboardModeBtns.forEach(btn => {
            btn.addEventListener('click', () => setKeyboardMode(btn.dataset.kbMode));
        });
    }
    if (DOM.keyboardSizeBtns) {
        DOM.keyboardSizeBtns.forEach(btn => {
            btn.addEventListener('click', () => setKeyboardSize(btn.dataset.kbSize));
        });
    }
    if (DOM.settingKeyboardHighlightToggle) {
        DOM.settingKeyboardHighlightToggle.addEventListener('click', () => {
            setKeyboardHighlightExpected(!engineConfig.keyboardHighlightExpected);
        });
    }
    
    // Nav header actions
    if (DOM.brandLogo) {
        DOM.brandLogo.addEventListener('click', () => {
            initTest();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    if (DOM.navTestBtn) {
        DOM.navTestBtn.addEventListener('click', () => {
            DOM.navTestBtn.classList.add('active');
            if (DOM.navPracticeBtn) DOM.navPracticeBtn.classList.remove('active');
            if (DOM.navStatsBtn) DOM.navStatsBtn.classList.remove('active');
            if (DOM.navLeaderboardBtn) DOM.navLeaderboardBtn.classList.remove('active');
            closePracticeHub();
            exitPracticeMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    if (DOM.navPracticeBtn) {
        DOM.navPracticeBtn.addEventListener('click', () => {
            DOM.navPracticeBtn.classList.add('active');
            if (DOM.navTestBtn) DOM.navTestBtn.classList.remove('active');
            if (DOM.navStatsBtn) DOM.navStatsBtn.classList.remove('active');
            if (DOM.navLeaderboardBtn) DOM.navLeaderboardBtn.classList.remove('active');
            openPracticeHub();
        });
    }
    if (DOM.practiceBackToTestBtn) {
        DOM.practiceBackToTestBtn.addEventListener('click', () => {
            if (DOM.navTestBtn) DOM.navTestBtn.click();
        });
    }
    if (DOM.exitPracticeBannerBtn) {
        DOM.exitPracticeBannerBtn.addEventListener('click', () => {
            exitPracticeMode(true);
        });
    }
    if (DOM.practiceStartAdaptiveBtn) {
        DOM.practiceStartAdaptiveBtn.addEventListener('click', startAdaptiveWeakKeyPractice);
    }
    if (DOM.practiceModeBtns) {
        DOM.practiceModeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const modeId = btn.dataset.practiceMode;
                if (modeId === 'weak-key') {
                    setSelectedPracticeMode(modeId);
                    startAdaptiveWeakKeyPractice();
                } else {
                    setSelectedPracticeMode(modeId);
                }
            });
        });
    }
    if (DOM.navStatsBtn) {
        DOM.navStatsBtn.addEventListener('click', () => {
            DOM.navStatsBtn.classList.add('active');
            if (DOM.navTestBtn) DOM.navTestBtn.classList.remove('active');
            if (DOM.navPracticeBtn) DOM.navPracticeBtn.classList.remove('active');
            if (DOM.personalRecordsSection) {
                DOM.personalRecordsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
    if (DOM.navLeaderboardBtn) {
        DOM.navLeaderboardBtn.addEventListener('click', () => {
            DOM.navLeaderboardBtn.classList.add('active');
            if (DOM.navTestBtn) DOM.navTestBtn.classList.remove('active');
            if (DOM.navPracticeBtn) DOM.navPracticeBtn.classList.remove('active');
            if (DOM.leaderboardSection) {
                DOM.leaderboardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
    
    // History & Analytics Filters
    if (DOM.historyRangeBtns) {
        DOM.historyRangeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                DOM.historyRangeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                setHistoryFilter('range', btn.dataset.historyRange);
            });
        });
    }
    if (DOM.historyModeFilter) {
        DOM.historyModeFilter.addEventListener('change', (e) => {
            setHistoryFilter('mode', e.target.value);
        });
    }
    if (DOM.historyDiffFilter) {
        DOM.historyDiffFilter.addEventListener('change', (e) => {
            setHistoryFilter('difficulty', e.target.value);
        });
    }

    // Leaderboard filter tabs
    DOM.leaderboardFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.leaderboardFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setLeaderboardFilter(btn.dataset.filter);
        });
    });
    
    // Settings Modal
    const updateStorageUsageBadge = () => {
        if (!DOM.storageUsageText) return;
        const bytes = getStorageUsageBytes();
        DOM.storageUsageText.textContent = `${(bytes / 1024).toFixed(1)} KB used`;
    };

    if (DOM.openSettingsBtn) {
        DOM.openSettingsBtn.addEventListener('click', () => {
            updateStorageUsageBadge();
            openModal(DOM.settingsModal);
        });
    }
    if (DOM.closeSettingsBtn) {
        DOM.closeSettingsBtn.addEventListener('click', () => closeModal(DOM.settingsModal));
    }
    if (DOM.settingsModal) {
        DOM.settingsModal.addEventListener('click', (e) => {
            if (e.target === DOM.settingsModal) closeModal(DOM.settingsModal);
        });
    }
    
    // Settings Category Tabs (with keyboard navigation)
    const activateSettingsTab = (tabBtn) => {
        const targetId = tabBtn.dataset.settingsTab;
        DOM.settingsTabs.forEach(btn => {
            const isTarget = btn === tabBtn;
            btn.classList.toggle('active', isTarget);
            btn.setAttribute('aria-selected', String(isTarget));
        });
        DOM.settingsPanels.forEach(panel => {
            const match = panel.id === `settingsPanel-${targetId}`;
            panel.classList.toggle('active', match);
            panel.hidden = !match;
        });
    };

    DOM.settingsTabs.forEach((btn, idx) => {
        btn.addEventListener('click', () => activateSettingsTab(btn));
        btn.addEventListener('keydown', (e) => {
            if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) {
                e.preventDefault();
                const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
                const next = DOM.settingsTabs[(idx + dir + DOM.settingsTabs.length) % DOM.settingsTabs.length];
                next.focus();
                activateSettingsTab(next);
            }
        });
    });

    // Settings Controls — Appearance, Typography, Typing, Animation, General, Data
    DOM.accentBtns.forEach(btn => {
        btn.addEventListener('click', () => setAccent(btn.dataset.accent));
    });
    DOM.fontSizeBtns.forEach(btn => {
        btn.addEventListener('click', () => setFontSize(btn.dataset.font));
    });
    DOM.fontFamilyBtns.forEach(btn => {
        btn.addEventListener('click', () => setFontFamily(btn.dataset.fontFamily));
    });
    DOM.lineHeightBtns.forEach(btn => {
        btn.addEventListener('click', () => setLineHeight(btn.dataset.lineHeight));
    });
    DOM.fontWeightBtns.forEach(btn => {
        btn.addEventListener('click', () => setFontWeight(btn.dataset.fontWeight));
    });
    DOM.caretStyleBtns.forEach(btn => {
        btn.addEventListener('click', () => setCaretStyle(btn.dataset.caret));
    });
    DOM.typingHighlightBtns.forEach(btn => {
        btn.addEventListener('click', () => setTypingHighlight(btn.dataset.highlight));
    });
    if (DOM.settingAutoScrollToggle) {
        DOM.settingAutoScrollToggle.addEventListener('click', () => setAutoScroll(!engineConfig.autoScroll));
    }
    if (DOM.settingPauseOnBlurToggle) {
        DOM.settingPauseOnBlurToggle.addEventListener('click', () => setPauseOnBlur(!engineConfig.pauseOnBlur));
    }
    if (DOM.settingFocusDimmingToggle) {
        DOM.settingFocusDimmingToggle.addEventListener('click', () => setFocusDimming(!engineConfig.focusDimming));
    }
    DOM.animationIntensityBtns.forEach(btn => {
        btn.addEventListener('click', () => setAnimationIntensity(btn.dataset.animIntensity));
    });
    if (DOM.settingReducedMotionToggle) {
        DOM.settingReducedMotionToggle.addEventListener('click', () => setReducedMotion(!engineConfig.reducedMotion));
    }
    if (DOM.settingDisableEffectsToggle) {
        DOM.settingDisableEffectsToggle.addEventListener('click', () => setDisableDecorativeEffects(!engineConfig.disableDecorativeEffects));
    }
    DOM.defaultModeBtns.forEach(btn => {
        btn.addEventListener('click', () => setDefaultMode(btn.dataset.defaultMode));
    });
    DOM.defaultTimeBtns.forEach(btn => {
        btn.addEventListener('click', () => setDefaultTimeLimit(btn.dataset.defaultTime));
    });
    DOM.defaultDiffBtns.forEach(btn => {
        btn.addEventListener('click', () => setDefaultDifficulty(btn.dataset.defaultDiff));
    });

    if (DOM.exportFullBackupBtn) {
        DOM.exportFullBackupBtn.addEventListener('click', () => {
            try {
                exportData(createFullBackup(), `flashtype-full-backup-${Date.now()}.json`, 'application/json');
            } catch {
                showToast('Failed to export backup');
            }
        });
    }
    if (DOM.exportSettingsBtn) {
        DOM.exportSettingsBtn.addEventListener('click', () => {
            exportData(createSettingsBackup(), `flashtype-settings-${Date.now()}.json`, 'application/json');
        });
    }
    if (DOM.settingsExportHistoryBtn) {
        DOM.settingsExportHistoryBtn.addEventListener('click', exportAllHistoryAsCsv);
    }

    let pendingValidatedBackup = null;
    const closeRestoreModal = () => {
        pendingValidatedBackup = null;
        if (DOM.restorePreviewModal) DOM.restorePreviewModal.style.display = 'none';
    };

    const executeRestore = (mode) => {
        if (!pendingValidatedBackup) return;
        const res = applyValidatedBackup(pendingValidatedBackup, mode);
        closeRestoreModal();
        if (res.success) {
            updatePersonalRecordsUI();
            displayLeaderboard();
            renderPracticeHub();
            updateStorageUsageBadge();
            initTest();
            showToast(mode === 'replace' ? 'Backup replaced existing data!' : 'Backup merged safely!');
        } else {
            showToast(`Restore failed: ${res.error}`);
        }
    };

    if (DOM.importBackupBtn && DOM.importBackupInput) {
        DOM.importBackupBtn.addEventListener('click', () => {
            DOM.importBackupInput.value = '';
            DOM.importBackupInput.click();
        });
        DOM.importBackupInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onerror = () => showToast('Failed to read backup file.');
            reader.onload = () => {
                const validated = parseAndValidateBackup(String(reader.result || ''));
                if (!validated.valid) {
                    showToast(`Import rejected: ${validated.error}`);
                    return;
                }
                pendingValidatedBackup = validated;
                if (DOM.restorePreviewSummary) {
                    const p = validated.preview;
                    DOM.restorePreviewSummary.innerHTML = `
                        <div class="restore-preview-row"><span>Backup Type</span><strong>${escapeHtml(validated.type.toUpperCase())} (v${escapeHtml(validated.schemaVersion)})</strong></div>
                        <div class="restore-preview-row"><span>Exported At</span><strong>${escapeHtml(validated.exportedAt.slice(0, 19).replace('T', ' '))}</strong></div>
                        <div class="restore-preview-row"><span>Test History Records</span><strong>${escapeHtml(p.historyCount)}</strong></div>
                        <div class="restore-preview-row"><span>Leaderboard Entries</span><strong>${escapeHtml(p.leaderboardCount)}</strong></div>
                        <div class="restore-preview-row"><span>Practice Sessions / Completed</span><strong>${escapeHtml(p.practiceSessions)} / ${escapeHtml(p.completedLessons)}</strong></div>
                        <div class="restore-preview-row"><span>Achievements Included</span><strong>${escapeHtml(p.achievementsCount || 0)}</strong></div>
                        <div class="restore-preview-row"><span>Preferences Included</span><strong>${p.hasSettings ? 'Yes' : 'No'}</strong></div>
                    `;
                }
                if (DOM.settingsModal) DOM.settingsModal.style.display = 'none';
                if (DOM.restorePreviewModal) DOM.restorePreviewModal.style.display = 'flex';
            };
            reader.readAsText(file);
        });
    }

    if (DOM.closeRestoreModalBtn) DOM.closeRestoreModalBtn.addEventListener('click', closeRestoreModal);
    if (DOM.cancelRestoreBtn) DOM.cancelRestoreBtn.addEventListener('click', closeRestoreModal);
    if (DOM.confirmMergeRestoreBtn) DOM.confirmMergeRestoreBtn.addEventListener('click', () => executeRestore('merge'));
    if (DOM.confirmReplaceRestoreBtn) DOM.confirmReplaceRestoreBtn.addEventListener('click', () => executeRestore('replace'));

    if (DOM.resetSettingsBtn) {
        DOM.resetSettingsBtn.addEventListener('click', () => {
            resetAllSettings();
            syncModeUI(engineConfig.mode);
            updateStorageUsageBadge();
            initTest();
            showToast('Preferences reset to defaults');
        });
    }
    if (DOM.settingsClearHistoryBtn) {
        DOM.settingsClearHistoryBtn.addEventListener('click', () => {
            if (DOM.settingsModal) DOM.settingsModal.style.display = 'none';
            if (DOM.clearHistoryModal) DOM.clearHistoryModal.style.display = 'flex';
        });
    }

    if (DOM.resetAllAppDataBtn) {
        DOM.resetAllAppDataBtn.addEventListener('click', () => {
            if (DOM.settingsModal) DOM.settingsModal.style.display = 'none';
            if (DOM.resetAppDataModal) DOM.resetAppDataModal.style.display = 'flex';
        });
    }
    const closeResetAppModal = () => {
        if (DOM.resetAppDataModal) DOM.resetAppDataModal.style.display = 'none';
    };
    if (DOM.closeResetAppModalBtn) DOM.closeResetAppModalBtn.addEventListener('click', closeResetAppModal);
    if (DOM.cancelResetAppBtn) DOM.cancelResetAppBtn.addEventListener('click', closeResetAppModal);
    if (DOM.confirmResetAppBtn) {
        DOM.confirmResetAppBtn.addEventListener('click', () => {
            closeResetAppModal();
            resetAllApplicationData(() => {
                resetAllSettings();
                syncModeUI(engineConfig.mode);
                updatePersonalRecordsUI();
                displayLeaderboard();
                renderPracticeHub();
                updateStorageUsageBadge();
                initTest();
                showToast('All application data reset');
            });
        });
    }
    const syncSoundUI = () => {
        if (DOM.settingSoundToggle) {
            DOM.settingSoundToggle.classList.toggle('active', engineConfig.soundEnabled);
            const label = DOM.settingSoundToggle.querySelector('.switch-label');
            if (label) label.textContent = engineConfig.soundEnabled ? 'Sound On' : 'Muted';
        }
        if (DOM.soundProfileSelect) {
            DOM.soundProfileSelect.value = engineConfig.soundProfile;
        }
        if (DOM.soundProfileDesc && SOUND_PROFILES[engineConfig.soundProfile]) {
            DOM.soundProfileDesc.textContent = SOUND_PROFILES[engineConfig.soundProfile].description;
        }
        if (DOM.soundVolumeSlider) {
            DOM.soundVolumeSlider.value = Math.round(engineConfig.soundVolume * 100);
        }
        if (DOM.soundVolumeValue) {
            DOM.soundVolumeValue.textContent = `${Math.round(engineConfig.soundVolume * 100)}%`;
        }
        if (DOM.keyPressVolumeSlider) {
            DOM.keyPressVolumeSlider.value = Math.round(engineConfig.keyPressVolume * 100);
        }
        if (DOM.keyPressVolumeValue) {
            DOM.keyPressVolumeValue.textContent = `${Math.round(engineConfig.keyPressVolume * 100)}%`;
        }
        if (DOM.keyReleaseVolumeSlider) {
            DOM.keyReleaseVolumeSlider.value = Math.round(engineConfig.keyReleaseVolume * 100);
        }
        if (DOM.keyReleaseVolumeValue) {
            DOM.keyReleaseVolumeValue.textContent = `${Math.round(engineConfig.keyReleaseVolume * 100)}%`;
        }
        if (DOM.specialKeyVolumeSlider) {
            DOM.specialKeyVolumeSlider.value = Math.round(engineConfig.specialKeyVolume * 100);
        }
        if (DOM.specialKeyVolumeValue) {
            DOM.specialKeyVolumeValue.textContent = `${Math.round(engineConfig.specialKeyVolume * 100)}%`;
        }
        if (DOM.settingSoundVariationToggle) {
            DOM.settingSoundVariationToggle.classList.toggle('active', Boolean(engineConfig.soundVariation));
            const label = DOM.settingSoundVariationToggle.querySelector('.switch-label');
            if (label) label.textContent = engineConfig.soundVariation ? 'On' : 'Off';
        }
        if (DOM.soundOptionBtns) {
            DOM.soundOptionBtns.forEach(btn => {
                const key = btn.dataset.soundOption;
                btn.classList.toggle('active', Boolean(engineConfig.soundOptions[key]));
            });
        }
    };
    syncSoundUI();

    if (DOM.settingSoundToggle) {
        DOM.settingSoundToggle.addEventListener('click', () => {
            engineConfig.soundEnabled = !engineConfig.soundEnabled;
            syncSoundUI();
            saveSoundSettings();
        });
    }
    if (DOM.soundProfileSelect) {
        DOM.soundProfileSelect.addEventListener('change', (e) => {
            stopPreview();
            engineConfig.soundProfile = e.target.value;
            preloadProfileSamples(engineConfig.soundProfile);
            syncSoundUI();
            saveSoundSettings();
        });
    }
    if (DOM.soundVolumeSlider) {
        DOM.soundVolumeSlider.addEventListener('input', (e) => {
            const pct = parseInt(e.target.value, 10);
            setMasterVolume(pct / 100);
            if (DOM.soundVolumeValue) DOM.soundVolumeValue.textContent = `${pct}%`;
            saveSoundSettings();
        });
    }
    const bindSubVolumeSlider = (sliderEl, valueEl, configKey) => {
        if (!sliderEl) return;
        sliderEl.addEventListener('input', (e) => {
            const pct = parseInt(e.target.value, 10);
            engineConfig[configKey] = Math.max(0, Math.min(1, pct / 100));
            if (valueEl) valueEl.textContent = `${pct}%`;
            saveSoundSettings();
        });
    };
    bindSubVolumeSlider(DOM.keyPressVolumeSlider, DOM.keyPressVolumeValue, 'keyPressVolume');
    bindSubVolumeSlider(DOM.keyReleaseVolumeSlider, DOM.keyReleaseVolumeValue, 'keyReleaseVolume');
    bindSubVolumeSlider(DOM.specialKeyVolumeSlider, DOM.specialKeyVolumeValue, 'specialKeyVolume');
    if (DOM.settingSoundVariationToggle) {
        DOM.settingSoundVariationToggle.addEventListener('click', () => {
            engineConfig.soundVariation = !engineConfig.soundVariation;
            syncSoundUI();
            saveSoundSettings();
        });
    }
    if (DOM.soundPreviewBtn) {
        DOM.soundPreviewBtn.addEventListener('click', () => {
            previewSoundProfile(engineConfig.soundProfile);
        });
    }
    if (DOM.soundOptionBtns) {
        DOM.soundOptionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.soundOption;
                engineConfig.soundOptions[key] = !engineConfig.soundOptions[key];
                btn.classList.toggle('active', Boolean(engineConfig.soundOptions[key]));
                saveSoundSettings();
            });
        });
    }
    if (DOM.setDarkThemeBtn) DOM.setDarkThemeBtn.addEventListener('click', () => setTheme('dark'));
    if (DOM.setLightThemeBtn) DOM.setLightThemeBtn.addEventListener('click', () => setTheme('light'));
    if (DOM.setOledThemeBtn) DOM.setOledThemeBtn.addEventListener('click', () => setTheme('oled'));
    
    // Resume AudioContext on first user interaction (Desktop & Mobile)
    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('mousedown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    
    // Mode Buttons
    DOM.modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            engineConfig.mode = btn.dataset.mode;
            syncModeUI(engineConfig.mode);
            initTest();
        });
    });
    
    // Time Sub-options
    if (DOM.timeOptions) {
        DOM.timeOptions.querySelectorAll('.sub-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const timeVal = btn.dataset.time;
                if (timeVal === 'custom') {
                    const customSec = parseInt(prompt("Enter custom test duration in seconds (10 to 600):", "45"), 10);
                    if (!isNaN(customSec) && customSec >= 10 && customSec <= 600) {
                        engineConfig.timeLimit = customSec;
                        DOM.timeOptions.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        initTest();
                    }
                } else {
                    engineConfig.timeLimit = parseInt(timeVal, 10);
                    DOM.timeOptions.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    initTest();
                }
            });
        });
    }
    
    // Words Sub-options
    if (DOM.wordsOptions) {
        DOM.wordsOptions.querySelectorAll('.sub-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const wordsVal = btn.dataset.words;
                if (wordsVal === 'custom') {
                    const customWords = parseInt(prompt("Enter custom word count (5 to 500):", "35"), 10);
                    if (!isNaN(customWords) && customWords >= 5 && customWords <= 500) {
                        engineConfig.wordCount = customWords;
                        DOM.wordsOptions.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        initTest();
                    }
                } else {
                    engineConfig.wordCount = parseInt(wordsVal, 10);
                    DOM.wordsOptions.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    initTest();
                }
            });
        });
    }
    
    // Quote Sub-options
    if (DOM.quoteOptions) {
        DOM.quoteOptions.querySelectorAll('.sub-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                DOM.quoteOptions.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                engineConfig.quoteLength = btn.dataset.quoteLen;
                initTest();
            });
        });
    }
    
    // Custom Text Modal
    if (DOM.openCustomModalBtn) {
        DOM.openCustomModalBtn.addEventListener('click', () => {
            if (DOM.customTextInput) DOM.customTextInput.value = engineConfig.customText;
            if (DOM.customModal) DOM.customModal.style.display = 'flex';
        });
    }
    if (DOM.closeCustomModalBtn) {
        DOM.closeCustomModalBtn.addEventListener('click', () => {
            if (DOM.customModal) DOM.customModal.style.display = 'none';
        });
    }
    if (DOM.cancelCustomTextBtn) {
        DOM.cancelCustomTextBtn.addEventListener('click', () => {
            if (DOM.customModal) DOM.customModal.style.display = 'none';
        });
    }
    if (DOM.customModal) {
        DOM.customModal.addEventListener('click', (e) => {
            if (e.target === DOM.customModal) {
                DOM.customModal.style.display = 'none';
            }
        });
    }
    if (DOM.clearHistoryModal) {
        DOM.clearHistoryModal.addEventListener('click', (e) => {
            if (e.target === DOM.clearHistoryModal) {
                DOM.clearHistoryModal.style.display = 'none';
            }
        });
    }
    if (DOM.saveCustomTextBtn) {
        DOM.saveCustomTextBtn.addEventListener('click', () => {
            const text = cleanCustomText(DOM.customTextInput ? DOM.customTextInput.value : '');
            if (text.length > 0) {
                engineConfig.customText = text;
                if (DOM.customModal) DOM.customModal.style.display = 'none';
                initTest();
            } else {
                alert("Please enter at least a few words.");
            }
        });
    }
    
    // Modifier Toggles
    if (DOM.togglePunctuation) {
        DOM.togglePunctuation.addEventListener('click', () => {
            engineConfig.includePunctuation = !engineConfig.includePunctuation;
            DOM.togglePunctuation.classList.toggle('active', engineConfig.includePunctuation);
            DOM.togglePunctuation.setAttribute('aria-pressed', String(engineConfig.includePunctuation));
            initTest();
        });
    }
    if (DOM.toggleNumbers) {
        DOM.toggleNumbers.addEventListener('click', () => {
            engineConfig.includeNumbers = !engineConfig.includeNumbers;
            DOM.toggleNumbers.classList.toggle('active', engineConfig.includeNumbers);
            DOM.toggleNumbers.setAttribute('aria-pressed', String(engineConfig.includeNumbers));
            initTest();
        });
    }
    
    // Difficulty Buttons
    DOM.difficultyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.difficultyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            engineConfig.difficulty = btn.dataset.level;
            initTest();
        });
    });
    
    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (DOM.settingsModal && DOM.settingsModal.style.display === 'flex') {
                closeModal(DOM.settingsModal);
                return;
            }
            if (DOM.customModal && DOM.customModal.style.display === 'flex') {
                closeModal(DOM.customModal);
                return;
            }
            if (DOM.clearHistoryModal && DOM.clearHistoryModal.style.display === 'flex') {
                closeModal(DOM.clearHistoryModal);
                return;
            }
            if (DOM.restorePreviewModal && DOM.restorePreviewModal.style.display === 'flex') {
                closeModal(DOM.restorePreviewModal);
                return;
            }
            if (DOM.resetAppDataModal && DOM.resetAppDataModal.style.display === 'flex') {
                closeModal(DOM.resetAppDataModal);
                return;
            }
            initTest();
        } else if (e.altKey && (e.key === 'k' || e.key === 'K')) {
            e.preventDefault();
            setVirtualKeyboardVisible(!engineConfig.showKeyboard);
        }
    });
    
    // Window & visualViewport Resize -> Recalculate Caret and Redraw Charts (RAF-coalesced)
    let resizeRaf = null;
    const handleViewportChange = () => {
        if (resizeRaf !== null) return;
        resizeRaf = requestAnimationFrame(() => {
            resizeRaf = null;
            updateCaret();
            if (engineState.isTestFinished) {
                drawWpmChart();
            }
            drawHistoryTrendChart(getFilteredHistory());
        });
    };
    window.addEventListener('resize', handleViewportChange);
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleViewportChange);
    }
    
    // Font load handler: ensures caret accurately snaps once custom fonts resolve
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            requestAnimationFrame(updateCaret);
        });
    }
}
