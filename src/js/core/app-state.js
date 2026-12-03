/**
 * FlashType — Core Application State & Configuration
 */

export const engineConfig = {
    mode: 'time',             // 'time' | 'words' | 'quote' | 'custom'
    difficulty: 'medium',     // 'easy' | 'medium' | 'hard'
    timeLimit: 30,            // seconds (for time mode)
    wordCount: 25,            // word count (for words mode)
    quoteLength: 'all',       // 'all' | 'short' | 'medium' | 'long'
    includePunctuation: false,
    includeNumbers: false,

    // Sound
    soundEnabled: true,
    soundProfile: 'mechanical-brown',
    soundVolume: 0.7,
    keyPressVolume: 1.0,
    keyReleaseVolume: 0.55,
    specialKeyVolume: 0.9,
    soundVariation: true,
    soundOptions: {
        keypress: true,
        release: true,
        backspace: true,
        enter: true,
        spacebar: true,
        error: true,
        completion: true
    },

    // Appearance & Typography
    theme: 'dark',            // 'dark' | 'light' | 'oled'
    accent: 'emerald',        // 'emerald' | 'blue' | 'amber' | 'rose'
    fontSize: 'md',           // 'sm' | 'md' | 'lg' | 'xl'
    fontFamily: 'jetbrains',  // 'jetbrains' | 'fira' | 'roboto' | 'system'
    lineHeight: 'normal',     // 'compact' | 'normal' | 'relaxed'
    fontWeight: '400',        // '400' | '500' | '600'

    // Typing Experience
    caretStyle: 'line',       // 'line' | 'underline' | 'block' | 'off'
    typingHighlight: 'all',   // 'all' | 'errors' | 'none'
    autoScroll: true,
    pauseOnBlur: true,
    focusDimming: true,

    // Keyboard
    showKeyboard: false,
    keyboardMode: 'compact',  // 'compact' | 'full'
    keyboardSize: 'md',       // 'sm' | 'md' | 'lg'
    keyboardHighlightExpected: true,

    // Animation
    animationIntensity: 'normal', // 'normal' | 'subtle' | 'none'
    reducedMotion: false,
    disableDecorativeEffects: false,

    // General Defaults
    defaultMode: 'time',
    defaultTimeLimit: 30,
    defaultDifficulty: 'medium',

    customText: "The only limit to our realization of tomorrow will be our doubts of today."
};

export const engineState = {
    targetText: '',
    currentInput: '',
    prevInputLength: 0,
    startTime: null,
    endTime: null,
    timerInterval: null,
    isTestActive: false,
    isTestFinished: false,
    isPaused: false,
    pausedAt: null,
    isComposing: false,
    
    // Keystroke & Error Analytics
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    incorrectKeystrokes: 0,
    extraCharacters: 0,
    missedCharacters: 0,
    correctedErrors: 0,
    uncorrectedErrors: 0,
    
    // Graph Time-Series & Error markers
    timeSeries: [],           // [{ second: 0, netWpm: 0, rawWpm: 0 }, ...]
    errorSeconds: [],         // array of seconds when errors occurred
    lastSampleSecond: 0,
    
    // Mistyped Key Frequency Tracker
    keyMistakes: {},          // { 'e': 3, 'r': 1 }
    
    currentCharIndex: 0,
    charSpans: [],
    activePractice: null      // { lessonId, title, category, practiceMode, targetSkill, targetAccuracy }
};

export function resetEngineState() {
    engineState.startTime = null;
    engineState.endTime = null;
    engineState.isTestActive = false;
    engineState.isTestFinished = false;
    engineState.isPaused = false;
    engineState.pausedAt = null;
    engineState.isComposing = false;
    engineState.currentInput = '';
    engineState.prevInputLength = 0;
    engineState.totalKeystrokes = 0;
    engineState.correctKeystrokes = 0;
    engineState.incorrectKeystrokes = 0;
    engineState.extraCharacters = 0;
    engineState.missedCharacters = 0;
    engineState.correctedErrors = 0;
    engineState.uncorrectedErrors = 0;
    engineState.currentCharIndex = 0;
    engineState.timeSeries = [];
    engineState.errorSeconds = [];
    engineState.lastSampleSecond = 0;
    engineState.keyMistakes = {};
}
