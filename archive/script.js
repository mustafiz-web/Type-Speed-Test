/**
 * FlashType Engine & Advanced Performance Analytics
 * Type at the Speed of Thought | Precision Liquid Glass Typing Engine
 * Original sound synthesis and audio playback behavior are strictly preserved.
 */

// ==========================================
// 1. BUILT-IN VOCABULARIES & DATA
// ==========================================

const wordBanks = {
    easy: [
        "the", "of", "and", "a", "to", "in", "is", "you", "that", "it", "he", "was", "for", "on", "are",
        "as", "with", "his", "they", "at", "be", "this", "have", "from", "or", "one", "had", "by", "word",
        "but", "not", "what", "all", "were", "we", "when", "your", "can", "said", "there", "use", "an",
        "each", "which", "she", "do", "how", "their", "if", "will", "up", "other", "about", "out", "many",
        "then", "them", "these", "so", "some", "her", "would", "make", "like", "him", "into", "time", "has",
        "look", "two", "more", "write", "go", "see", "number", "no", "way", "could", "people", "my", "than",
        "first", "water", "been", "call", "who", "oil", "its", "now", "find", "long", "down", "day", "did",
        "get", "come", "made", "may", "part", "over", "new", "sound", "take", "only", "little", "work",
        "know", "place", "year", "live", "me", "back", "give", "most", "very", "after", "thing", "our",
        "just", "name", "good", "sentence", "man", "think", "say", "great", "where", "help", "through",
        "much", "before", "line", "right", "too", "mean", "old", "any", "same", "tell", "boy", "follow",
        "came", "want", "show", "also", "around", "farm", "three", "small", "set", "put", "end", "does",
        "another", "well", "large", "must", "big", "even", "such", "because", "turn", "here", "why", "ask",
        "went", "men", "read", "need", "land", "different", "home", "us", "move", "try", "kind", "hand",
        "picture", "again", "change", "off", "play", "spell", "air", "away", "animal", "house", "point",
        "page", "letter", "mother", "answer", "found", "study", "still", "learn", "should", "world", "high"
    ],
    medium: [
        "about", "search", "other", "which", "their", "contact", "business", "online", "first", "would",
        "services", "these", "click", "service", "price", "people", "state", "email", "health", "world",
        "products", "music", "should", "product", "system", "policy", "number", "please", "support", "available",
        "copyright", "support", "message", "after", "software", "video", "where", "rights", "public", "books",
        "school", "through", "links", "review", "years", "order", "privacy", "items", "company", "group",
        "under", "general", "research", "january", "reviews", "program", "games", "could", "great", "united",
        "hotel", "center", "store", "travel", "comments", "report", "member", "details", "terms", "before",
        "hotels", "network", "device", "computer", "systems", "development", "access", "management", "blog",
        "design", "features", "forum", "market", "finance", "hardware", "process", "center", "action",
        "quality", "series", "project", "today", "technology", "security", "personal", "current", "version",
        "section", "sports", "player", "members", "society", "archive", "station", "surface", "dynamic",
        "learning", "storage", "nature", "balance", "kitchen", "picture", "pattern", "produce", "program",
        "promise", "provide", "purpose", "quarter", "radical", "random", "rapidly", "readily", "reflect",
        "regular", "relate", "release", "remain", "replace", "require", "rescue", "reserve", "resolve",
        "respect", "restore", "result", "reveal", "reverse", "routine", "running", "satisfy", "science"
    ],
    hard: [
        "sophisticated", "entrepreneurship", "cryptocurrency", "infrastructure", "photosynthesis",
        "interconnected", "archaeological", "biotechnology", "cybersecurity", "phenomenon", "juxtaposition",
        "synchronous", "asynchronous", "architecture", "equilibrium", "methodology", "vulnerability",
        "extraordinary", "revolutionary", "subconscious", "consequence", "biodiversity", "philosophical",
        "telecommunication", "neuroscience", "nanotechnology", "counterintuitive", "disproportionate",
        "electromagnetism", "epistemology", "gastrointestinal", "heterogeneous", "hyperbolic", "idiosyncrasy",
        "incomprehensible", "indispensable", "jurisprudence", "kaleidoscope", "luminescence", "microbiology",
        "misconception", "multidimensional", "narcissistic", "obsolescence", "paleontology", "parliamentary",
        "quintessential", "rehabilitation", "schizophrenia", "thermodynamics", "unprecedented", "vicissitude",
        "xenophobia", "yield-generating", "zeitgeist", "cryptographic", "decentralization", "deterministic",
        "differentiation", "disenfranchise", "electrocardiogram", "environmentalist", "extraterrestrial",
        "fluorescence", "generalization", "hyperactivity", "idiosyncratic", "impenetrable", "inconsequential",
        "indiscriminate", "insurmountable", "interdisciplinary", "jurisdiction", "lexicographical",
        "macroeconomics", "metamorphosis", "neuropathology", "oligopoly", "pancreatitis", "psychopharmacology"
    ]
};

const quoteBanks = {
    short: [
        { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
        { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
        { text: "Whatever you are, be a good one.", author: "Abraham Lincoln" },
        { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
        { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
        { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
        { text: "Time is money.", author: "Benjamin Franklin" },
        { text: "Dream big and dare to fail.", author: "Norman Vaughan" }
    ],
    medium: [
        { text: "The quick brown fox jumps over the lazy dog. Practice makes perfect when learning new skills.", author: "Traditional Pangram" },
        { text: "Technology has transformed the way we communicate, learn, and collaborate across the world.", author: "Anonymous" },
        { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
        { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
        { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
        { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" }
    ],
    long: [
        { text: "Sophisticated algorithms enable artificial intelligence to process complex data structures efficiently, transforming industries and modern scientific research.", author: "Computer Science Journal" },
        { text: "Entrepreneurship requires resilience, innovation, and strategic thinking to navigate market uncertainties and create enduring value for society.", author: "Business Review" },
        { text: "Two roads diverged in a wood, and I took the one less traveled by, and that has made all the difference in where I arrived today.", author: "Robert Frost" },
        { text: "It is not the critic who counts; not the man who points out how the strong man stumbles, but the one who is actually in the arena, striving valiantly.", author: "Theodore Roosevelt" },
        { text: "The greatest glory in living lies not in never falling, but in rising every time we fall, learning from mistakes and persisting onward.", author: "Nelson Mandela" }
    ]
};

// Keyboard Layout Matrix
const keyboardLayout = [
    ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "backspace"],
    ["tab", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "\\"],
    ["caps", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "enter"],
    ["shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", "shift"],
    ["space"]
];

const shiftedKeyMap = {
    '~': '`', '!': '1', '@': '2', '#': '3', '$': '4', '%': '5',
    '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', '_': '-',
    '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'",
    '<': ',', '>': '.', '?': '/'
};

// O(1) Virtual Key Elements Map
const virtualKeyMap = new Map();

// ==========================================
// 2. AUDIO SYSTEM (ABSOLUTELY PRESERVED)
// ==========================================

const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = 'sine') {
    if (!engineConfig.soundEnabled) return;
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playCorrectSound() {
    playSound(800, 0.05, 'sine');
}

function playIncorrectSound() {
    playSound(200, 0.1, 'sawtooth');
}

function playCompleteSound() {
    playSound(523.25, 0.2, 'sine'); // C5
    setTimeout(() => playSound(659.25, 0.2, 'sine'), 100); // E5
    setTimeout(() => playSound(783.99, 0.3, 'sine'), 200); // G5
}

// ==========================================
// 3. ENGINE STATE & CONFIGURATION
// ==========================================

const engineConfig = {
    mode: 'time',             // 'time' | 'words' | 'quote' | 'custom'
    difficulty: 'medium',     // 'easy' | 'medium' | 'hard'
    timeLimit: 30,            // seconds (for time mode)
    wordCount: 25,            // word count (for words mode)
    quoteLength: 'all',       // 'all' | 'short' | 'medium' | 'long'
    includePunctuation: false,
    includeNumbers: false,
    soundEnabled: true,
    fontSize: 'md',           // 'sm' | 'md' | 'lg' | 'xl'
    fontFamily: 'jetbrains',  // 'jetbrains' | 'fira' | 'roboto' | 'system'
    caretStyle: 'line',       // 'line' | 'underline' | 'block' | 'off'
    showKeyboard: false,
    theme: 'dark',            // 'dark' | 'light' | 'oled'
    customText: "The only limit to our realization of tomorrow will be our doubts of today."
};

let engineState = {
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
    
    // Keystroke & Error Analytics
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    incorrectKeystrokes: 0,
    extraCharacters: 0,
    correctedErrors: 0,
    uncorrectedErrors: 0,
    
    // Graph Time-Series & Error markers
    timeSeries: [],           // [{ second: 0, netWpm: 0, rawWpm: 0 }, ...]
    errorSeconds: [],         // array of seconds when errors occurred
    lastSampleSecond: 0,
    
    // Mistyped Key Frequency Tracker
    keyMistakes: {},          // { 'e': 3, 'r': 1 }
    
    currentCharIndex: 0
};

// ==========================================
// 4. DOM ELEMENTS
// ==========================================

const DOM = {
    sentenceDisplay: document.getElementById('sentenceDisplay'),
    typingInput: document.getElementById('typingInput'),
    typingSurface: document.getElementById('typingSurface'),
    liquidCaret: document.getElementById('liquidCaret'),
    timerDisplay: document.getElementById('timer'),
    wpmDisplay: document.getElementById('wpm'),
    rawWpmDisplay: document.getElementById('rawWpm'),
    accuracyDisplay: document.getElementById('accuracy'),
    errorsDisplay: document.getElementById('errorsCount'),
    progressBar: document.getElementById('progressBar'),
    resultsSection: document.getElementById('resultsSection'),
    
    // Detailed Result Metrics
    finalWpm: document.getElementById('finalWpm'),
    finalRawWpm: document.getElementById('finalRawWpm'),
    finalAccuracy: document.getElementById('finalAccuracy'),
    finalTime: document.getElementById('finalTime'),
    finalCorrectChars: document.getElementById('finalCorrectChars'),
    finalIncorrectChars: document.getElementById('finalIncorrectChars'),
    finalExtraChars: document.getElementById('finalExtraChars'),
    finalCorrectedErrors: document.getElementById('finalCorrectedErrors'),
    finalUncorrectedErrors: document.getElementById('finalUncorrectedErrors'),
    finalConsistency: document.getElementById('finalConsistency'),
    
    // Graph & Heatmap Elements
    wpmChartCanvas: document.getElementById('wpmChartCanvas'),
    mistypedKeysBox: document.getElementById('mistypedKeysBox'),
    mistypedBadges: document.getElementById('mistypedBadges'),
    
    // Virtual Keyboard
    virtualKeyboardWrapper: document.getElementById('virtualKeyboardWrapper'),
    virtualKeyboard: document.getElementById('virtualKeyboard'),
    toggleKeyboardQuickBtn: document.getElementById('toggleKeyboardQuickBtn'),
    closeKeyboardBtn: document.getElementById('closeKeyboardBtn'),
    settingKeyboardToggle: document.getElementById('settingKeyboardToggle'),
    
    // Navigation & Actions
    brandLogo: document.getElementById('brandLogo'),
    navTestBtn: document.getElementById('navTestBtn'),
    navPracticeBtn: document.getElementById('navPracticeBtn'),
    navStatsBtn: document.getElementById('navStatsBtn'),
    navLeaderboardBtn: document.getElementById('navLeaderboardBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    restartBtn: document.getElementById('restartBtn'),
    resultsRestartBtn: document.getElementById('resultsRestartBtn'),
    shareResultBtn: document.getElementById('shareResultBtn'),
    exportResultCsvBtn: document.getElementById('exportResultCsvBtn'),
    exportResultJsonBtn: document.getElementById('exportResultJsonBtn'),
    themeToggle: document.getElementById('themeToggle'),
    bgAnimation: document.getElementById('bgAnimation'),
    focusNotice: document.getElementById('focusNotice'),
    pauseNotice: document.getElementById('pauseNotice'),
    
    // Personal Records & History
    personalRecordsSection: document.getElementById('personalRecordsSection'),
    recordBestWpm: document.getElementById('recordBestWpm'),
    recordAvgWpm: document.getElementById('recordAvgWpm'),
    recordBestAccuracy: document.getElementById('recordBestAccuracy'),
    recordTotalTests: document.getElementById('recordTotalTests'),
    historyTableBody: document.getElementById('historyTableBody'),
    exportAllHistoryBtn: document.getElementById('exportAllHistoryBtn'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    
    // Leaderboard
    leaderboardSection: document.getElementById('leaderboardSection'),
    leaderboardList: document.getElementById('leaderboardList'),
    leaderboardFilterBtns: document.querySelectorAll('.leaderboard-filters .sub-btn'),
    
    // Mode & Sub Controls
    modeBtns: document.querySelectorAll('.mode-btn'),
    difficultyBtns: document.querySelectorAll('.difficulty-btn'),
    timeOptions: document.getElementById('timeOptions'),
    wordsOptions: document.getElementById('wordsOptions'),
    quoteOptions: document.getElementById('quoteOptions'),
    customOptions: document.getElementById('customOptions'),
    togglePunctuation: document.getElementById('togglePunctuation'),
    toggleNumbers: document.getElementById('toggleNumbers'),
    
    // Settings Modal
    settingsModal: document.getElementById('settingsModal'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    fontFamilyBtns: document.querySelectorAll('#fontFamilyControl .sub-btn'),
    fontSizeBtns: document.querySelectorAll('#fontSizeControl .sub-btn'),
    caretStyleBtns: document.querySelectorAll('#caretStyleControl .sub-btn'),
    settingSoundToggle: document.getElementById('settingSoundToggle'),
    setDarkThemeBtn: document.getElementById('setDarkThemeBtn'),
    setLightThemeBtn: document.getElementById('setLightThemeBtn'),
    setOledThemeBtn: document.getElementById('setOledThemeBtn'),
    
    // Custom Text Modal
    customModal: document.getElementById('customModal'),
    openCustomModalBtn: document.getElementById('openCustomModalBtn'),
    customTextInput: document.getElementById('customTextInput'),
    saveCustomTextBtn: document.getElementById('saveCustomTextBtn'),
    cancelCustomTextBtn: document.getElementById('cancelCustomTextBtn'),
    closeCustomModalBtn: document.getElementById('closeCustomModalBtn'),
    
    // Clear History Modal
    clearHistoryModal: document.getElementById('clearHistoryModal'),
    confirmClearHistoryBtn: document.getElementById('confirmClearHistoryBtn'),
    cancelClearHistoryBtn: document.getElementById('cancelClearHistoryBtn'),
    closeClearModalBtn: document.getElementById('closeClearModalBtn'),
    
    // Toast Notification
    glassToast: document.getElementById('glassToast'),
    toastMessage: document.getElementById('toastMessage')
};

let currentLeaderboardFilter = 'all';

// ==========================================
// 5. SECURITY & UTILITIES
// ==========================================

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function safeGetStorage(key, fallback = []) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    } catch (e) {
        console.warn(`SafeStorage: Corrupted key "${key}", using fallback.`);
        return fallback;
    }
}

function safeSetStorage(key, val) {
    try {
        localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
        console.error(`SafeStorage: Failed to write "${key}":`, e);
    }
}

// ==========================================
// 6. WORD GENERATOR
// ==========================================

function getRandomWord(difficulty) {
    const list = wordBanks[difficulty] || wordBanks.medium;
    return list[Math.floor(Math.random() * list.length)];
}

function generateWords(count, difficulty, withPunctuation, withNumbers) {
    const words = [];
    const punctuationMarks = [',', '.', ';', '?', '!', '-'];
    
    for (let i = 0; i < count; i++) {
        let word = getRandomWord(difficulty);
        
        if (withNumbers && Math.random() < 0.12) {
            const numType = Math.random();
            if (numType < 0.33) {
                word = String(Math.floor(Math.random() * 90 + 10));
            } else if (numType < 0.66) {
                word = String(Math.floor(Math.random() * 900 + 100));
            } else {
                word = String(Math.floor(Math.random() * 20 + 2010));
            }
        }
        
        if (withPunctuation && !/^\d+$/.test(word)) {
            if (i === 0 || Math.random() < 0.15) {
                word = word.charAt(0).toUpperCase() + word.slice(1);
            }
            if (Math.random() < 0.18) {
                const mark = punctuationMarks[Math.floor(Math.random() * punctuationMarks.length)];
                word += mark;
            }
        }
        
        words.push(word);
    }
    
    return words.join(' ');
}

function getRandomQuote(category) {
    let pool = [];
    if (category === 'all' || !quoteBanks[category]) {
        pool = [...quoteBanks.short, ...quoteBanks.medium, ...quoteBanks.long];
    } else {
        pool = quoteBanks[category];
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return cleanCustomText(selected.text);
}

function cleanCustomText(text) {
    if (!text) return '';
    return text
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014]/g, '-')
        .replace(/[\u00A0\u2002-\u200B]/g, ' ')
        .replace(/\r\n|\r|\n|\t/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

function generateTestContent() {
    switch (engineConfig.mode) {
        case 'time':
            return generateWords(65, engineConfig.difficulty, engineConfig.includePunctuation, engineConfig.includeNumbers);
        case 'words':
            return generateWords(engineConfig.wordCount, engineConfig.difficulty, engineConfig.includePunctuation, engineConfig.includeNumbers);
        case 'quote':
            return getRandomQuote(engineConfig.quoteLength);
        case 'custom':
            return cleanCustomText(engineConfig.customText) || "FlashType — Type at the speed of thought. Speed meets precision in every keystroke.";
        default:
            return generateWords(30, 'medium', false, false);
    }
}

function appendMoreWords(count = 20) {
    const additionalWords = ' ' + generateWords(count, engineConfig.difficulty, engineConfig.includePunctuation, engineConfig.includeNumbers);
    const startIndex = engineState.targetText.length;
    engineState.targetText += additionalWords;
    
    const frag = document.createDocumentFragment();
    for (let i = startIndex; i < engineState.targetText.length; i++) {
        const char = engineState.targetText[i];
        const span = document.createElement('span');
        span.textContent = char;
        if (char === ' ') {
            span.classList.add('space');
        }
        frag.appendChild(span);
    }
    DOM.sentenceDisplay.appendChild(frag);
}

// ==========================================
// 7. UI RENDERING & CARET POSITIONING
// ==========================================

function displayTargetText() {
    DOM.sentenceDisplay.innerHTML = '';
    const frag = document.createDocumentFragment();
    
    for (let i = 0; i < engineState.targetText.length; i++) {
        const span = document.createElement('span');
        const char = engineState.targetText[i];
        span.textContent = char;
        if (char === ' ') {
            span.classList.add('space');
        }
        if (i === 0) {
            span.classList.add('current');
        }
        frag.appendChild(span);
    }
    
    DOM.sentenceDisplay.appendChild(frag);
    requestAnimationFrame(updateCaret);
}

function updateCaret() {
    if (!DOM.liquidCaret || !DOM.sentenceDisplay || !DOM.typingSurface) return;
    
    const currentSpan = DOM.sentenceDisplay.querySelector('span.current');
    const surfaceRect = DOM.typingSurface.getBoundingClientRect();
    const displayRect = DOM.sentenceDisplay.getBoundingClientRect();
    
    if (currentSpan) {
        const spanRect = currentSpan.getBoundingClientRect();
        const left = spanRect.left - surfaceRect.left;
        const top = spanRect.top - surfaceRect.top;
        
        DOM.liquidCaret.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        DOM.liquidCaret.style.height = `${spanRect.height}px`;
        DOM.liquidCaret.style.opacity = '1';
        
        // Auto-scroll so current line is always comfortably visible in the 3-line view
        const currentTopOffset = spanRect.top - displayRect.top;
        const lineHeight = spanRect.height || 36;
        if (currentTopOffset > lineHeight * 1.5) {
            DOM.sentenceDisplay.scrollTop += Math.round(currentTopOffset - lineHeight);
        } else if (currentTopOffset < 0) {
            DOM.sentenceDisplay.scrollTop = Math.max(0, DOM.sentenceDisplay.scrollTop + currentTopOffset);
        }
    } else {
        const allSpans = DOM.sentenceDisplay.querySelectorAll('span');
        if (allSpans.length > 0) {
            const lastSpan = allSpans[allSpans.length - 1];
            const lastRect = lastSpan.getBoundingClientRect();
            const left = lastRect.right - surfaceRect.left;
            const top = lastRect.top - surfaceRect.top;
            DOM.liquidCaret.style.transform = `translate3d(${left}px, ${top}px, 0)`;
            DOM.liquidCaret.style.height = `${lastRect.height}px`;
        }
    }
}

// ==========================================
// 8. VIRTUAL KEYBOARD SYSTEM
// ==========================================

function renderVirtualKeyboard() {
    if (!DOM.virtualKeyboard) return;
    DOM.virtualKeyboard.innerHTML = '';
    virtualKeyMap.clear();
    
    keyboardLayout.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('vk-row');
        
        row.forEach(key => {
            const keyDiv = document.createElement('div');
            keyDiv.classList.add('vk-key');
            keyDiv.textContent = key.toUpperCase();
            
            if (key === 'space') {
                keyDiv.classList.add('vk-key-space');
                keyDiv.textContent = '';
                virtualKeyMap.set(' ', keyDiv);
            } else if (['backspace', 'tab', 'caps', 'enter', 'shift'].includes(key)) {
                keyDiv.classList.add('vk-key-wide');
                virtualKeyMap.set(key, keyDiv);
            } else {
                virtualKeyMap.set(key.toLowerCase(), keyDiv);
                virtualKeyMap.set(key.toUpperCase(), keyDiv);
            }
            
            rowDiv.appendChild(keyDiv);
        });
        
        DOM.virtualKeyboard.appendChild(rowDiv);
    });
    
    // Register shifted punctuation marks to their base physical key
    for (const [shifted, base] of Object.entries(shiftedKeyMap)) {
        const baseEl = virtualKeyMap.get(base);
        if (baseEl) {
            virtualKeyMap.set(shifted, baseEl);
        }
    }
}

function flashVirtualKey(char, isCorrect) {
    if (!engineConfig.showKeyboard) return;
    
    const keyEl = virtualKeyMap.get(char);
    if (!keyEl) return;
    
    const cls = isCorrect ? 'key-correct' : 'key-incorrect';
    keyEl.classList.remove('key-correct', 'key-incorrect');
    void keyEl.offsetWidth; // Force reflow
    keyEl.classList.add(cls);
    
    setTimeout(() => {
        keyEl.classList.remove(cls);
    }, isCorrect ? 150 : 250);
}

function applyKeyboardHeatmap() {
    if (!DOM.virtualKeyboard) return;
    
    DOM.virtualKeyboard.querySelectorAll('.vk-key').forEach(k => {
        k.classList.remove('heat-1', 'heat-2', 'heat-3', 'heat-4');
    });
    
    const mistakes = engineState.keyMistakes;
    const errorKeys = Object.keys(mistakes);
    if (errorKeys.length === 0) return;
    
    const maxErrors = Math.max(...Object.values(mistakes));
    
    errorKeys.forEach(char => {
        const count = mistakes[char];
        const keyEl = virtualKeyMap.get(char);
        if (!keyEl) return;
        
        const ratio = count / maxErrors;
        if (ratio > 0.75) keyEl.classList.add('heat-4');
        else if (ratio > 0.5) keyEl.classList.add('heat-3');
        else if (ratio > 0.25) keyEl.classList.add('heat-2');
        else keyEl.classList.add('heat-1');
    });
}

function setVirtualKeyboardVisible(visible) {
    engineConfig.showKeyboard = visible;
    if (DOM.virtualKeyboardWrapper) {
        DOM.virtualKeyboardWrapper.style.display = visible ? 'block' : 'none';
    }
    if (DOM.settingKeyboardToggle) {
        DOM.settingKeyboardToggle.classList.toggle('active', visible);
        DOM.settingKeyboardToggle.querySelector('.switch-label').textContent = visible ? 'Enabled' : 'Disabled';
    }
    if (visible) {
        requestAnimationFrame(updateCaret);
    }
}

// ==========================================
// 9. TIMER & METRIC CALCULATIONS
// ==========================================

function formatTime(totalSeconds) {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getElapsedMinutes() {
    if (!engineState.startTime) return 0.001;
    const now = engineState.endTime || performance.now();
    return Math.max(0.001, (now - engineState.startTime) / 60000);
}

function calculateMetrics() {
    const elapsedMinutes = getElapsedMinutes();
    const elapsedSeconds = engineState.startTime ? (performance.now() - engineState.startTime) / 1000 : 0;
    
    // Stabilize live WPM during initial 0.5s to prevent instantaneous 300+ WPM spikes on single keystroke
    let rawWpm = 0;
    let netWpm = 0;
    
    if (elapsedSeconds >= 0.5 || engineState.isTestFinished) {
        rawWpm = Math.max(0, Math.round((engineState.totalKeystrokes / 5) / elapsedMinutes));
        const errorPenalty = (engineState.uncorrectedErrors / 5) / elapsedMinutes;
        netWpm = Math.max(0, Math.round(rawWpm - errorPenalty));
    }
    
    // Accuracy = (Correct keystrokes / Total keystrokes) * 100
    const accuracy = engineState.totalKeystrokes > 0
        ? Math.max(0, Math.min(100, Math.round((engineState.correctKeystrokes / engineState.totalKeystrokes) * 100)))
        : 100;
        
    return { rawWpm, netWpm, accuracy, elapsedMinutes };
}

function calculateConsistency() {
    const samples = engineState.timeSeries.map(s => s.netWpm).filter(w => w > 0);
    if (samples.length < 2) return 100;
    
    const mean = samples.reduce((acc, v) => acc + v, 0) / samples.length;
    if (mean === 0) return 100;
    
    const variance = samples.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / samples.length;
    const stdDev = Math.sqrt(variance);
    const coefficientOfVariation = stdDev / mean;
    
    return Math.max(0, Math.min(100, Math.round((1 - coefficientOfVariation) * 100)));
}

function updateStatsUI() {
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    
    if (DOM.wpmDisplay) DOM.wpmDisplay.textContent = netWpm;
    if (DOM.rawWpmDisplay) DOM.rawWpmDisplay.textContent = rawWpm;
    if (DOM.accuracyDisplay) DOM.accuracyDisplay.textContent = accuracy + '%';
    if (DOM.errorsDisplay) DOM.errorsDisplay.textContent = `${engineState.uncorrectedErrors}`;
    
    updateBackgroundSpeed(netWpm);
}

function startTimer() {
    if (engineState.timerInterval) {
        clearInterval(engineState.timerInterval);
    }
    
    engineState.startTime = performance.now();
    engineState.timeSeries = [{ second: 0, netWpm: 0, rawWpm: 0 }];
    engineState.errorSeconds = [];
    engineState.lastSampleSecond = 0;
    engineState.timerInterval = setInterval(handleTimerTick, 100);
    
    document.body.classList.add('typing-in-progress');
}

function handleTimerTick() {
    if (!engineState.isTestActive || engineState.isPaused) return;
    
    const elapsedSeconds = (performance.now() - engineState.startTime) / 1000;
    const wholeSecond = Math.floor(elapsedSeconds);
    
    // Sample live metrics once every second for the WPM graph
    if (wholeSecond > engineState.lastSampleSecond) {
        const { netWpm, rawWpm } = calculateMetrics();
        engineState.timeSeries.push({
            second: wholeSecond,
            netWpm,
            rawWpm
        });
        engineState.lastSampleSecond = wholeSecond;
    }
    
    if (engineConfig.mode === 'time') {
        const remainingSeconds = Math.max(0, Math.ceil(engineConfig.timeLimit - elapsedSeconds));
        DOM.timerDisplay.textContent = formatTime(remainingSeconds);
        
        const progress = Math.min(100, (elapsedSeconds / engineConfig.timeLimit) * 100);
        DOM.progressBar.style.width = progress + '%';
        
        if (remainingSeconds <= 0) {
            completeTest();
            return;
        }
    } else {
        DOM.timerDisplay.textContent = formatTime(elapsedSeconds);
        
        const progress = engineState.targetText.length > 0
            ? Math.min(100, (engineState.currentInput.length / engineState.targetText.length) * 100)
            : 0;
        DOM.progressBar.style.width = progress + '%';
    }
    
    updateStatsUI();
}

function pauseTest() {
    if (!engineState.isTestActive || engineState.isTestFinished || engineState.isPaused) return;
    engineState.isPaused = true;
    engineState.pausedAt = performance.now();
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'inline-flex';
}

function resumeTest() {
    if (!engineState.isTestActive || !engineState.isPaused) return;
    const pauseDuration = performance.now() - engineState.pausedAt;
    engineState.startTime += pauseDuration;
    engineState.isPaused = false;
    engineState.pausedAt = null;
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'none';
}

function resetStats() {
    if (engineState.timerInterval) {
        clearInterval(engineState.timerInterval);
        engineState.timerInterval = null;
    }
    
    engineState.startTime = null;
    engineState.endTime = null;
    engineState.isTestActive = false;
    engineState.isTestFinished = false;
    engineState.isPaused = false;
    engineState.pausedAt = null;
    engineState.currentInput = '';
    engineState.prevInputLength = 0;
    engineState.totalKeystrokes = 0;
    engineState.correctKeystrokes = 0;
    engineState.incorrectKeystrokes = 0;
    engineState.extraCharacters = 0;
    engineState.correctedErrors = 0;
    engineState.uncorrectedErrors = 0;
    engineState.currentCharIndex = 0;
    engineState.timeSeries = [];
    engineState.errorSeconds = [];
    engineState.lastSampleSecond = 0;
    engineState.keyMistakes = {};
    
    document.body.classList.remove('typing-in-progress');
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'none';
    
    if (engineConfig.mode === 'time') {
        DOM.timerDisplay.textContent = formatTime(engineConfig.timeLimit);
    } else {
        DOM.timerDisplay.textContent = '00:00';
    }
    
    if (DOM.wpmDisplay) DOM.wpmDisplay.textContent = '0';
    if (DOM.rawWpmDisplay) DOM.rawWpmDisplay.textContent = '0';
    if (DOM.accuracyDisplay) DOM.accuracyDisplay.textContent = '100%';
    if (DOM.errorsDisplay) DOM.errorsDisplay.textContent = '0';
    DOM.progressBar.style.width = '0%';
    
    DOM.resultsSection.classList.remove('show');
    DOM.typingInput.value = '';
    DOM.typingInput.disabled = false;
    DOM.typingInput.focus();
    DOM.sentenceDisplay.scrollTop = 0;
    
    if (DOM.virtualKeyboard) {
        DOM.virtualKeyboard.querySelectorAll('.vk-key').forEach(k => {
            k.classList.remove('heat-1', 'heat-2', 'heat-3', 'heat-4', 'key-correct', 'key-incorrect');
        });
    }
    if (DOM.mistypedKeysBox) {
        DOM.mistypedKeysBox.style.display = 'none';
    }
    
    requestAnimationFrame(updateCaret);
}

// ==========================================
// 10. TYPING ENGINE & INPUT HANDLER (QA AUDITED)
// ==========================================

function handleTyping(e) {
    if (engineState.isTestFinished) return;
    
    if (engineState.isPaused) {
        resumeTest();
    }
    
    if (!engineState.isTestActive) {
        if (DOM.typingInput.value.length === 0) return;
        engineState.isTestActive = true;
        startTimer();
    }
    
    let rawTyped = DOM.typingInput.value;
    
    // Continuous replenishment in time mode before bounds & indexing
    if (engineConfig.mode === 'time') {
        if (engineState.targetText.length - rawTyped.length < 40) {
            appendMoreWords(25);
        }
    }
    
    const targetText = engineState.targetText;
    const prevLen = engineState.prevInputLength;
    const rawLen = rawTyped.length;
    const prevTyped = engineState.currentInput;
    
    // Keystroke analysis & sound feedback (Preserved original sound behavior)
    if (rawLen > prevLen) {
        for (let i = prevLen; i < rawLen; i++) {
            engineState.totalKeystrokes++;
            const charTyped = rawTyped[i];
            const expectedChar = targetText[i];
            
            if (expectedChar !== undefined && charTyped === expectedChar) {
                engineState.correctKeystrokes++;
                flashVirtualKey(charTyped, true);
                playCorrectSound();
            } else {
                engineState.incorrectKeystrokes++;
                if (expectedChar === undefined) {
                    engineState.extraCharacters++;
                }
                flashVirtualKey(charTyped, false);
                playIncorrectSound();
                
                engineState.keyMistakes[charTyped] = (engineState.keyMistakes[charTyped] || 0) + 1;
                
                const sec = Math.floor((performance.now() - engineState.startTime) / 1000);
                if (!engineState.errorSeconds.includes(sec)) {
                    engineState.errorSeconds.push(sec);
                }
            }
        }
    } else if (rawLen < prevLen) {
        // Backspace detected (No sound, as in original behavior)
        flashVirtualKey('backspace', true);
        
        for (let i = rawLen; i < prevLen; i++) {
            if (i < targetText.length && prevTyped[i] !== targetText[i]) {
                engineState.correctedErrors++;
            }
        }
    }
    
    // Manage bounds for words, quote, and custom modes
    let curTyped = rawTyped;
    if (engineConfig.mode !== 'time') {
        if (rawLen > targetText.length) {
            curTyped = rawTyped.slice(0, targetText.length);
            DOM.typingInput.value = curTyped;
        }
    }
    
    const curLen = curTyped.length;
    engineState.currentInput = curTyped;
    engineState.prevInputLength = curLen;
    engineState.currentCharIndex = curLen;
    
    // Validate character spans
    const spans = DOM.sentenceDisplay.querySelectorAll('span');
    let uncorrectedCount = 0;
    
    for (let i = 0; i < spans.length; i++) {
        const span = spans[i];
        span.classList.remove('correct', 'incorrect', 'current');
        
        if (i < curLen) {
            if (curTyped[i] === targetText[i]) {
                span.classList.add('correct');
            } else {
                span.classList.add('incorrect');
                uncorrectedCount++;
            }
        } else if (i === curLen) {
            span.classList.add('current');
        }
    }
    
    engineState.uncorrectedErrors = uncorrectedCount;
    updateStatsUI();
    requestAnimationFrame(updateCaret);
    
    // Mode completion check for words, quote, and custom modes
    if (engineConfig.mode !== 'time') {
        if (curLen >= targetText.length) {
            completeTest();
        }
    }
}

// ==========================================
// 11. REAL-TIME WPM CANVAS GRAPH RENDERING
// ==========================================

function drawWpmChart() {
    const canvas = DOM.wpmChartCanvas;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    // Handle cases where canvas or container hasn't resolved layout width
    const clientW = rect.width || canvas.parentElement.clientWidth || 760;
    const clientH = Math.min(230, Math.max(160, Math.round(clientW * 0.32)));
    
    canvas.width = clientW * dpr;
    canvas.height = clientH * dpr;
    ctx.scale(dpr, dpr);
    
    const width = clientW;
    const height = clientH;
    ctx.clearRect(0, 0, width, height);
    
    let data = engineState.timeSeries;
    if (data.length < 2) {
        data = [{ second: 0, netWpm: 0, rawWpm: 0 }, { second: 1, netWpm: 0, rawWpm: 0 }];
    }
    
    const padLeft = 40;
    const padRight = 20;
    const padTop = 20;
    const padBottom = 30;
    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);
    
    const allWpm = data.flatMap(d => [d.netWpm, d.rawWpm]);
    const maxVal = Math.max(80, Math.ceil(Math.max(...allWpm) / 20) * 20);
    const maxSec = Math.max(1, data[data.length - 1].second);
    
    const isLight = document.body.classList.contains('light-theme');
    ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.07)';
    ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.lineWidth = 1;
    
    // Y-axis grid lines
    const ySteps = 4;
    for (let i = 0; i <= ySteps; i++) {
        const val = Math.round((maxVal / ySteps) * i);
        const y = padTop + plotH - (val / maxVal) * plotH;
        
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();
        
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(val, padLeft - 8, y);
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
    const getY = (wpm) => padTop + plotH - (wpm / maxVal) * plotH;
    
    const netStrokeColor = isLight ? '#0284c7' : '#38bdf8';
    const rawStrokeColor = isLight ? '#7c3aed' : '#a855f7';
    const errorColor = isLight ? '#e11d48' : '#f43f5e';
    const areaStart = isLight ? 'rgba(2, 132, 199, 0.22)' : 'rgba(56, 189, 248, 0.35)';
    
    // 1. Raw WPM Line (Dashed)
    ctx.beginPath();
    ctx.strokeStyle = rawStrokeColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    data.forEach((pt, i) => {
        const x = getX(pt.second);
        const y = getY(pt.rawWpm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    
    // 2. Net WPM Area Gradient & Spline
    const gradient = ctx.createLinearGradient(0, padTop, 0, height - padBottom);
    gradient.addColorStop(0, areaStart);
    gradient.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
    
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
    ctx.strokeStyle = netStrokeColor;
    ctx.lineWidth = 2.5;
    data.forEach((pt, i) => {
        const x = getX(pt.second);
        const y = getY(pt.netWpm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    data.forEach(pt => {
        const x = getX(pt.second);
        const y = getY(pt.netWpm);
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = netStrokeColor;
        ctx.fill();
    });
    
    // 3. Error Markers on Timeline
    engineState.errorSeconds.forEach(sec => {
        const x = getX(sec);
        const y = height - padBottom - 6;
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = errorColor;
        ctx.fill();
    });
}

// ==========================================
// 12. TEST COMPLETION, ANALYTICS & RECORDS
// ==========================================

function completeTest() {
    if (engineState.isTestFinished) return;
    
    engineState.endTime = performance.now();
    engineState.isTestActive = false;
    engineState.isTestFinished = true;
    engineState.isPaused = false;
    
    document.body.classList.remove('typing-in-progress');
    if (DOM.pauseNotice) DOM.pauseNotice.style.display = 'none';
    
    if (engineState.timerInterval) {
        clearInterval(engineState.timerInterval);
        engineState.timerInterval = null;
    }
    
    DOM.typingInput.disabled = true;
    playCompleteSound();
    
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    const consistency = calculateConsistency();
    const totalElapsedSec = (engineState.endTime - engineState.startTime) / 1000;
    
    if (engineState.timeSeries.length === 0 || engineState.timeSeries[engineState.timeSeries.length - 1].second < Math.floor(totalElapsedSec)) {
        engineState.timeSeries.push({
            second: Math.round(totalElapsedSec),
            netWpm,
            rawWpm
        });
    }
    
    // Update Results Section
    if (DOM.finalWpm) DOM.finalWpm.textContent = netWpm;
    if (DOM.finalRawWpm) DOM.finalRawWpm.textContent = rawWpm;
    if (DOM.finalAccuracy) DOM.finalAccuracy.textContent = accuracy + '%';
    if (DOM.finalConsistency) DOM.finalConsistency.textContent = consistency + '%';
    if (DOM.finalTime) DOM.finalTime.textContent = formatTime(totalElapsedSec);
    if (DOM.finalCorrectChars) DOM.finalCorrectChars.textContent = engineState.correctKeystrokes;
    if (DOM.finalIncorrectChars) DOM.finalIncorrectChars.textContent = engineState.incorrectKeystrokes;
    if (DOM.finalExtraChars) DOM.finalExtraChars.textContent = engineState.extraCharacters;
    if (DOM.finalCorrectedErrors) DOM.finalCorrectedErrors.textContent = engineState.correctedErrors;
    if (DOM.finalUncorrectedErrors) DOM.finalUncorrectedErrors.textContent = engineState.uncorrectedErrors;
    
    renderMistypedBadges();
    applyKeyboardHeatmap();
    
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
        duration: Math.round(totalElapsedSec),
        correctChars: engineState.correctKeystrokes,
        errors: engineState.incorrectKeystrokes
    };
    
    saveTestRecord(resultRecord);
    saveToLeaderboard(netWpm, accuracy, engineConfig.difficulty, engineConfig.mode);
    
    setTimeout(() => {
        DOM.resultsSection.classList.add('show');
        DOM.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        requestAnimationFrame(drawWpmChart);
    }, 200);
}

function renderMistypedBadges() {
    if (!DOM.mistypedKeysBox || !DOM.mistypedBadges) return;
    
    const mistakes = engineState.keyMistakes;
    const sorted = Object.entries(mistakes).sort((a, b) => b[1] - a[1]);
    
    if (sorted.length === 0) {
        DOM.mistypedKeysBox.style.display = 'none';
        return;
    }
    
    DOM.mistypedBadges.innerHTML = '';
    sorted.slice(0, 5).forEach(([key, count]) => {
        const badge = document.createElement('span');
        badge.classList.add('mistyped-badge');
        const displayKey = key === ' ' ? 'SPACE' : escapeHtml(key.toUpperCase());
        badge.textContent = `${displayKey} (${count}×)`;
        DOM.mistypedBadges.appendChild(badge);
    });
    
    DOM.mistypedKeysBox.style.display = 'flex';
}

// ==========================================
// 13. LOCALSTORAGE: PERSONAL RECORDS & HISTORY
// ==========================================

function getHistory() {
    return safeGetStorage('typingStatsHistory', []);
}

function saveTestRecord(record) {
    let history = getHistory();
    history.unshift(record);
    if (history.length > 50) history = history.slice(0, 50);
    safeSetStorage('typingStatsHistory', history);
    updatePersonalRecordsUI();
    displayLeaderboard();
}

function updatePersonalRecordsUI() {
    const history = getHistory();
    
    if (history.length === 0) {
        if (DOM.recordBestWpm) DOM.recordBestWpm.innerHTML = `0 <small>WPM</small>`;
        if (DOM.recordAvgWpm) DOM.recordAvgWpm.innerHTML = `0 <small>WPM</small>`;
        if (DOM.recordBestAccuracy) DOM.recordBestAccuracy.textContent = `100%`;
        if (DOM.recordTotalTests) DOM.recordTotalTests.textContent = `0`;
        if (DOM.historyTableBody) {
            DOM.historyTableBody.innerHTML = `<tr><td colspan="7" class="empty-table">No tests recorded yet. Complete a test above!</td></tr>`;
        }
        return;
    }
    
    const bestWpm = Math.max(...history.map(h => Number(h.netWpm) || 0));
    const avgWpm = Math.round(history.reduce((acc, h) => acc + (Number(h.netWpm) || 0), 0) / history.length);
    const bestAcc = Math.max(...history.map(h => Number(h.accuracy) || 0));
    
    if (DOM.recordBestWpm) DOM.recordBestWpm.innerHTML = `${escapeHtml(bestWpm)} <small>WPM</small>`;
    if (DOM.recordAvgWpm) DOM.recordAvgWpm.innerHTML = `${escapeHtml(avgWpm)} <small>WPM</small>`;
    if (DOM.recordBestAccuracy) DOM.recordBestAccuracy.textContent = `${escapeHtml(bestAcc)}%`;
    if (DOM.recordTotalTests) DOM.recordTotalTests.textContent = `${escapeHtml(history.length)}`;
    
    // Render History Table (Last 10 entries) with full HTML sanitization
    if (DOM.historyTableBody) {
        DOM.historyTableBody.innerHTML = '';
        history.slice(0, 10).forEach((entry, i) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${i + 1}</td>
                <td>${escapeHtml(entry.date)}</td>
                <td><span class="shortcut-tag">${escapeHtml((entry.mode || 'time').toUpperCase())}</span></td>
                <td>${escapeHtml((entry.difficulty || 'medium').toUpperCase())}</td>
                <td style="font-weight:700; color:var(--text-primary);">${escapeHtml(entry.netWpm)} WPM</td>
                <td>${escapeHtml(entry.accuracy)}%</td>
                <td>${escapeHtml(entry.consistency || 100)}%</td>
            `;
            DOM.historyTableBody.appendChild(tr);
        });
    }
}

function clearAllHistory() {
    try {
        localStorage.removeItem('typingStatsHistory');
        localStorage.removeItem('typingLeaderboard');
        updatePersonalRecordsUI();
        displayLeaderboard();
        showToast("Personal records & history cleared! 🗑️");
    } catch (e) {
        console.error("Failed to clear history:", e);
    }
}

// ==========================================
// 14. LEADERBOARD SYSTEM (WITH FILTERS & SANITIZATION)
// ==========================================

function saveToLeaderboard(wpm, accuracy, difficulty, mode) {
    let leaderboard = safeGetStorage('typingLeaderboard', []);
    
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
    
    safeSetStorage('typingLeaderboard', leaderboard);
}

function displayLeaderboard() {
    if (!DOM.leaderboardList) return;
    
    let leaderboard = safeGetStorage('typingLeaderboard', []);
    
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

// ==========================================
// 15. EXPORT & SHARE (CSV, JSON, WEB SHARE)
// ==========================================

let toastTimeout = null;
function showToast(message) {
    if (!DOM.glassToast || !DOM.toastMessage) return;
    DOM.toastMessage.textContent = message;
    DOM.glassToast.classList.add('show');
    
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        DOM.glassToast.classList.remove('show');
    }, 2800);
}

function shareResult() {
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
                return; // User canceled native share dialog
            }
            copyShareText(shareData.text);
        });
    } else {
        copyShareText(shareData.text);
    }
}

function copyShareText(text) {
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

function exportData(content, fileName, mimeType) {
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

function exportResultAsCsv() {
    const history = getHistory();
    const { rawWpm, netWpm, accuracy } = calculateMetrics();
    const consistency = calculateConsistency();
    const duration = engineState.endTime && engineState.startTime 
        ? Math.round((engineState.endTime - engineState.startTime) / 1000)
        : (history[0] ? history[0].duration : 30);
        
    const csv = `Date,Mode,Difficulty,Net WPM,Raw WPM,Accuracy,Consistency,Duration (s),Correct Chars,Incorrect Chars\n"${new Date().toISOString()}","${engineConfig.mode}","${engineConfig.difficulty}",${netWpm},${rawWpm},${accuracy},${consistency},${duration},${engineState.correctKeystrokes},${engineState.incorrectKeystrokes}`;
    exportData(csv, `flashtype-result-${Date.now()}.csv`, 'text/csv');
}

function exportResultAsJson() {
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

function exportAllHistoryAsCsv() {
    const history = getHistory();
    if (history.length === 0) {
        showToast("No history to export!");
        return;
    }
    const headers = "Date,Time,Mode,Difficulty,Net WPM,Raw WPM,Accuracy,Consistency,Duration (s)\n";
    const rows = history.map(h => `"${h.date}","${h.time}","${h.mode}","${h.difficulty}",${h.netWpm},${h.rawWpm},${h.accuracy},${h.consistency || 100},${h.duration}`).join('\n');
    exportData(headers + rows, `flashtype-history-${Date.now()}.csv`, 'text/csv');
}

// ==========================================
// 16. INITIALIZATION & CONTROLS BINDING
// ==========================================

function initTest() {
    engineState.targetText = generateTestContent();
    resetStats();
    displayTargetText();
}

function updateBackgroundSpeed(wpm) {
    const particles = document.querySelectorAll('.particle');
    const speed = Math.max(8, 20 - (wpm / 10));
    particles.forEach(particle => {
        particle.style.animationDuration = speed + 's';
    });
}

function createParticles() {
    if (!DOM.bgAnimation) return;
    DOM.bgAnimation.innerHTML = '';
    for (let i = 0; i < 18; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = Math.random() * 10 + 8 + 's';
        DOM.bgAnimation.appendChild(particle);
    }
}

// Theme Management
function setTheme(themeName) {
    document.body.classList.remove('light-theme', 'dark-theme', 'oled-theme');
    
    if (themeName === 'light') {
        document.body.classList.add('light-theme');
    } else if (themeName === 'oled') {
        document.body.classList.add('oled-theme');
    } else {
        document.body.classList.add('dark-theme');
    }
    
    engineConfig.theme = themeName;
    safeSetStorage('theme', themeName);
    
    if (DOM.setDarkThemeBtn) DOM.setDarkThemeBtn.classList.toggle('active', themeName === 'dark');
    if (DOM.setLightThemeBtn) DOM.setLightThemeBtn.classList.toggle('active', themeName === 'light');
    if (DOM.setOledThemeBtn) DOM.setOledThemeBtn.classList.toggle('active', themeName === 'oled');
    
    requestAnimationFrame(drawWpmChart);
}

function toggleTheme() {
    const current = engineConfig.theme;
    if (current === 'dark') setTheme('light');
    else if (current === 'light') setTheme('oled');
    else setTheme('dark');
}

function loadTheme() {
    const saved = safeGetStorage('theme', 'dark');
    setTheme(typeof saved === 'string' ? saved : 'dark');
}

// Typography Controls
function setFontSize(size) {
    engineConfig.fontSize = size;
    DOM.sentenceDisplay.classList.remove('font-size-sm', 'font-size-md', 'font-size-lg', 'font-size-xl');
    DOM.sentenceDisplay.classList.add(`font-size-${size}`);
    
    DOM.fontSizeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.font === size);
    });
    requestAnimationFrame(updateCaret);
}

function setFontFamily(font) {
    engineConfig.fontFamily = font;
    DOM.typingSurface.classList.remove('font-family-jetbrains', 'font-family-fira', 'font-family-roboto', 'font-family-system');
    DOM.typingSurface.classList.add(`font-family-${font}`);
    
    DOM.fontFamilyBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.fontFamily === font);
    });
    requestAnimationFrame(updateCaret);
}

function setCaretStyle(style) {
    engineConfig.caretStyle = style;
    DOM.liquidCaret.classList.remove('caret-line', 'caret-underline', 'caret-block', 'caret-off');
    DOM.liquidCaret.classList.add(`caret-${style}`);
    
    DOM.caretStyleBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.caret === style);
    });
}

// Event Listeners Binding
function setupEventListeners() {
    // Focus surface clicks on typingInput
    DOM.typingSurface.addEventListener('click', () => {
        DOM.typingInput.focus();
        if (engineState.isPaused) {
            resumeTest();
        }
    });
    
    DOM.typingInput.addEventListener('focus', () => {
        DOM.typingSurface.classList.add('is-focused');
        if (engineState.isPaused) {
            resumeTest();
        }
    });
    
    DOM.typingInput.addEventListener('blur', () => {
        DOM.typingSurface.classList.remove('is-focused');
        if (engineState.isTestActive && !engineState.isTestFinished) {
            pauseTest();
        }
    });
    
    // Typing input
    DOM.typingInput.addEventListener('input', handleTyping);
    DOM.restartBtn.addEventListener('click', initTest);
    if (DOM.resultsRestartBtn) {
        DOM.resultsRestartBtn.addEventListener('click', () => {
            initTest();
            DOM.typingSurface.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
            DOM.clearHistoryModal.style.display = 'flex';
        });
    }
    if (DOM.cancelClearHistoryBtn) {
        DOM.cancelClearHistoryBtn.addEventListener('click', () => {
            DOM.clearHistoryModal.style.display = 'none';
        });
    }
    if (DOM.closeClearModalBtn) {
        DOM.closeClearModalBtn.addEventListener('click', () => {
            DOM.clearHistoryModal.style.display = 'none';
        });
    }
    if (DOM.confirmClearHistoryBtn) {
        DOM.confirmClearHistoryBtn.addEventListener('click', () => {
            DOM.clearHistoryModal.style.display = 'none';
            clearAllHistory();
        });
    }
    
    // Theme toggle
    DOM.themeToggle.addEventListener('click', toggleTheme);
    
    // Virtual Keyboard toggles
    if (DOM.toggleKeyboardQuickBtn) {
        DOM.toggleKeyboardQuickBtn.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                showToast("Virtual keyboard is optimized for tablet & desktop screens 💻");
                return;
            }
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
            engineConfig.mode = 'time';
            syncModeUI('time');
            initTest();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    if (DOM.navPracticeBtn) {
        DOM.navPracticeBtn.addEventListener('click', () => {
            DOM.navPracticeBtn.classList.add('active');
            if (DOM.navTestBtn) DOM.navTestBtn.classList.remove('active');
            if (DOM.navStatsBtn) DOM.navStatsBtn.classList.remove('active');
            if (DOM.navLeaderboardBtn) DOM.navLeaderboardBtn.classList.remove('active');
            engineConfig.mode = 'words';
            engineConfig.wordCount = 50;
            syncModeUI('words');
            initTest();
            window.scrollTo({ top: 0, behavior: 'smooth' });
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
    
    // Leaderboard filter tabs
    DOM.leaderboardFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.leaderboardFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLeaderboardFilter = btn.dataset.filter;
            displayLeaderboard();
        });
    });
    
    // Settings Modal
    if (DOM.openSettingsBtn) {
        DOM.openSettingsBtn.addEventListener('click', () => {
            DOM.settingsModal.style.display = 'flex';
        });
    }
    if (DOM.closeSettingsBtn) {
        DOM.closeSettingsBtn.addEventListener('click', () => {
            DOM.settingsModal.style.display = 'none';
        });
    }
    if (DOM.settingsModal) {
        DOM.settingsModal.addEventListener('click', (e) => {
            if (e.target === DOM.settingsModal) {
                DOM.settingsModal.style.display = 'none';
            }
        });
    }
    
    // Settings Controls
    DOM.fontSizeBtns.forEach(btn => {
        btn.addEventListener('click', () => setFontSize(btn.dataset.font));
    });
    DOM.fontFamilyBtns.forEach(btn => {
        btn.addEventListener('click', () => setFontFamily(btn.dataset.fontFamily));
    });
    DOM.caretStyleBtns.forEach(btn => {
        btn.addEventListener('click', () => setCaretStyle(btn.dataset.caret));
    });
    if (DOM.settingSoundToggle) {
        DOM.settingSoundToggle.addEventListener('click', () => {
            engineConfig.soundEnabled = !engineConfig.soundEnabled;
            DOM.settingSoundToggle.classList.toggle('active', engineConfig.soundEnabled);
            DOM.settingSoundToggle.querySelector('.switch-label').textContent = engineConfig.soundEnabled ? 'Sound On' : 'Muted';
        });
    }
    if (DOM.setDarkThemeBtn) DOM.setDarkThemeBtn.addEventListener('click', () => setTheme('dark'));
    if (DOM.setLightThemeBtn) DOM.setLightThemeBtn.addEventListener('click', () => setTheme('light'));
    if (DOM.setOledThemeBtn) DOM.setOledThemeBtn.addEventListener('click', () => setTheme('oled'));
    
    // Anti-cheat (Preserved)
    DOM.typingInput.addEventListener('paste', e => e.preventDefault());
    DOM.typingInput.addEventListener('contextmenu', e => e.preventDefault());
    
    // Resume AudioContext on first user interaction
    const unlockAudio = () => {
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
        window.removeEventListener('keydown', unlockAudio);
        window.removeEventListener('mousedown', unlockAudio);
    };
    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('mousedown', unlockAudio);
    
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
            DOM.customTextInput.value = engineConfig.customText;
            DOM.customModal.style.display = 'flex';
        });
    }
    if (DOM.closeCustomModalBtn) {
        DOM.closeCustomModalBtn.addEventListener('click', () => {
            DOM.customModal.style.display = 'none';
        });
    }
    if (DOM.cancelCustomTextBtn) {
        DOM.cancelCustomTextBtn.addEventListener('click', () => {
            DOM.customModal.style.display = 'none';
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
            const text = cleanCustomText(DOM.customTextInput.value);
            if (text.length > 0) {
                engineConfig.customText = text;
                DOM.customModal.style.display = 'none';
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
            initTest();
        });
    }
    if (DOM.toggleNumbers) {
        DOM.toggleNumbers.addEventListener('click', () => {
            engineConfig.includeNumbers = !engineConfig.includeNumbers;
            DOM.toggleNumbers.classList.toggle('active', engineConfig.includeNumbers);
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
                DOM.settingsModal.style.display = 'none';
                return;
            }
            if (DOM.customModal && DOM.customModal.style.display === 'flex') {
                DOM.customModal.style.display = 'none';
                return;
            }
            if (DOM.clearHistoryModal && DOM.clearHistoryModal.style.display === 'flex') {
                DOM.clearHistoryModal.style.display = 'none';
                return;
            }
            initTest();
        } else if (e.altKey && (e.key === 'k' || e.key === 'K')) {
            e.preventDefault();
            setVirtualKeyboardVisible(!engineConfig.showKeyboard);
        }
    });
    
    // Window Resize -> Recalculate Caret and Redraw Canvas
    window.addEventListener('resize', () => {
        requestAnimationFrame(updateCaret);
        if (engineState.isTestFinished) {
            requestAnimationFrame(drawWpmChart);
        }
    });
    
    // Font load handler: ensures caret accurately snaps once custom fonts resolve
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            requestAnimationFrame(updateCaret);
        });
    }
}

function syncModeUI(mode) {
    if (DOM.timeOptions) DOM.timeOptions.classList.toggle('active', mode === 'time');
    if (DOM.wordsOptions) DOM.wordsOptions.classList.toggle('active', mode === 'words');
    if (DOM.quoteOptions) DOM.quoteOptions.classList.toggle('active', mode === 'quote');
    if (DOM.customOptions) DOM.customOptions.classList.toggle('active', mode === 'custom');
}

// App Initialization
window.addEventListener('load', () => {
    createParticles();
    loadTheme();
    renderVirtualKeyboard();
    setupEventListeners();
    updatePersonalRecordsUI();
    displayLeaderboard();
    initTest();
});
