/**
 * FlashType — Practice Curriculum, Adaptive Exercise Generator & Progress Logic
 * 100% pure, deterministic local algorithms with zero external APIs.
 */

export const PRACTICE_CATEGORIES = [
    { id: 'beginner', label: 'Beginner Practice', level: 'Beginner' },
    { id: 'home-row', label: 'Home Row Practice', level: 'Beginner' },
    { id: 'top-row', label: 'Top Row Practice', level: 'Beginner' },
    { id: 'bottom-row', label: 'Bottom Row Practice', level: 'Beginner' },
    { id: 'number-row', label: 'Number Row Practice', level: 'Intermediate' },
    { id: 'punctuation', label: 'Punctuation Practice', level: 'Intermediate' },
    { id: 'common-words', label: 'Common Words', level: 'Intermediate' },
    { id: 'difficult-words', label: 'Difficult Words', level: 'Advanced' },
    { id: 'accuracy', label: 'Accuracy Training', level: 'Intermediate' },
    { id: 'speed', label: 'Speed Training', level: 'Advanced' },
    { id: 'custom-practice', label: 'Custom Text Practice', level: 'Custom' }
];

export const PRACTICE_MODES = [
    { id: 'unlimited', label: 'Unlimited', desc: 'Type at your own pace until the lesson text is complete.' },
    { id: 'timed', label: 'Timed (60s)', desc: '60-second focused drill to build sustained rhythm.' },
    { id: 'accuracy', label: 'Accuracy Focus', desc: 'Prioritize 96%+ precision over raw speed.' },
    { id: 'weak-key', label: 'Weak-Key Drill', desc: 'Adaptive exercise targeting your most mistyped keys.' },
    { id: 'custom', label: 'Custom Practice', desc: 'Practice with your own custom text.' }
];

export const PRACTICE_LESSONS = [
    // 1. Beginner Practice
    {
        id: 'beg-1',
        category: 'beginner',
        level: 'Beginner',
        title: 'Index Finger Anchors (F & J)',
        description: 'Build muscle memory around the tactile bumps on F and J with steady rhythm.',
        targetSkill: 'F / J / Space rhythm',
        targetAccuracy: 92,
        text: 'fff jjj fjf jfj ff jj fj jf fff jjj fjf jfj f j f j fj jf fjf jfj'
    },
    {
        id: 'beg-2',
        category: 'beginner',
        level: 'Beginner',
        title: 'First Short Words',
        description: 'Combine simple home and vowel keys into short, natural three-letter words.',
        targetSkill: 'Clean letter transitions',
        targetAccuracy: 92,
        text: 'ask lad sad fall all ask dad had lad sad fall all lad ask had dad'
    },
    // 2. Home Row Practice
    {
        id: 'home-1',
        category: 'home-row',
        level: 'Beginner',
        title: 'Left & Right Home Row',
        description: 'Master ASDF and JKL; without looking down at the keyboard.',
        targetSkill: 'ASDF JKL; precision',
        targetAccuracy: 94,
        text: 'asdf jkl; asdf jkl; fdsa ;lkj sad lad ask fall flask salad half glass'
    },
    {
        id: 'home-2',
        category: 'home-row',
        level: 'Beginner',
        title: 'Home Row Reach (G & H)',
        description: 'Practice extending index fingers inward to G and H and returning cleanly.',
        targetSkill: 'G / H inward reach',
        targetAccuracy: 94,
        text: 'glad half hash dash flash flag gash hall shall glass fall ash lash'
    },
    // 3. Top Row Practice
    {
        id: 'top-1',
        category: 'top-row',
        level: 'Beginner',
        title: 'Top Row Vowels & Consonants',
        description: 'Build fluid upward reaches for Q W E R T and Y U I O P.',
        targetSkill: 'QWERTYUIOP reach',
        targetAccuracy: 92,
        text: 'we try our power type write your quiet route true poet wire tier'
    },
    {
        id: 'top-2',
        category: 'top-row',
        level: 'Intermediate',
        title: 'Home-to-Top Transitions',
        description: 'Alternate smoothly between home row anchors and upper row keys.',
        targetSkill: 'Vertical finger travel',
        targetAccuracy: 94,
        text: 'water light start right other first great paper report quality'
    },
    // 4. Bottom Row Practice
    {
        id: 'bot-1',
        category: 'bottom-row',
        level: 'Beginner',
        title: 'Bottom Row Foundations',
        description: 'Develop accurate downward reaches for Z X C V B N M.',
        targetSkill: 'ZXCVBNM reach',
        targetAccuracy: 92,
        text: 'zest extra cabin voice brave noble music zoom exam cave verb next'
    },
    {
        id: 'bot-2',
        category: 'bottom-row',
        level: 'Intermediate',
        title: 'Full Three-Row Integration',
        description: 'Combine bottom row letters with full-word typing flow.',
        targetSkill: 'Cross-row coordination',
        targetAccuracy: 94,
        text: 'combine dynamic movement back from zinc box van man calm zero'
    },
    // 5. Number Row Practice
    {
        id: 'num-1',
        category: 'number-row',
        level: 'Intermediate',
        title: 'Number Row Basics (1–0)',
        description: 'Practice reaching the top number row while maintaining hand alignment.',
        targetSkill: 'Digit row accuracy',
        targetAccuracy: 92,
        text: '10 24 38 47 56 65 74 83 92 100 2025 365 404 808 1990 12345 67890'
    },
    {
        id: 'num-2',
        category: 'number-row',
        level: 'Intermediate',
        title: 'Mixed Words & Numbers',
        description: 'Switch cleanly between lowercase words and numeric figures.',
        targetSkill: 'Alphanumeric switching',
        targetAccuracy: 94,
        text: 'version 24 has 180 items across 12 modules and 45 active tests in 2026'
    },
    // 6. Punctuation Practice
    {
        id: 'punc-1',
        category: 'punctuation',
        level: 'Intermediate',
        title: 'Commas, Periods & Apostrophes',
        description: 'Type everyday sentence punctuation without breaking cadence.',
        targetSkill: 'Sentence punctuation',
        targetAccuracy: 94,
        text: "Hello, world. It's a clear day; keep typing, stay steady, and don't rush."
    },
    {
        id: 'punc-2',
        category: 'punctuation',
        level: 'Advanced',
        title: 'Quotes, Colons & Symbols',
        description: 'Master shifted punctuation marks and technical symbols.',
        targetSkill: 'Shift + symbol control',
        targetAccuracy: 94,
        text: 'Note: "speed" (net WPM) = (chars / 5) - errors! Ready? Yes; 100%.'
    },
    // 7. Common Words
    {
        id: 'com-1',
        category: 'common-words',
        level: 'Intermediate',
        title: 'Top 50 High-Frequency Words',
        description: 'Automate the most common English words for instant baseline speed.',
        targetSkill: 'Whole-word recognition',
        targetAccuracy: 95,
        text: 'the and for that with this from have they will would there their what about which when make like time'
    },
    {
        id: 'com-2',
        category: 'common-words',
        level: 'Intermediate',
        title: 'Connecting Phrases & Flow',
        description: 'Link common prepositions and verbs smoothly across spaces.',
        targetSkill: 'Sustained word flow',
        targetAccuracy: 95,
        text: 'in the middle of the day we can look back and find a better way to work through every small detail'
    },
    // 8. Difficult Words
    {
        id: 'diff-1',
        category: 'difficult-words',
        level: 'Advanced',
        title: 'Long Technical Vocabulary',
        description: 'Build endurance on multi-syllable technical and academic words.',
        targetSkill: 'Complex spelling sequences',
        targetAccuracy: 93,
        text: 'architecture synchronous asynchronous infrastructure cryptocurrency cybersecurity equilibrium methodology'
    },
    {
        id: 'diff-2',
        category: 'difficult-words',
        level: 'Advanced',
        title: 'Uncommon Letter Combinations',
        description: 'Challenge finger independence with rare bigrams and alternating hands.',
        targetSkill: 'Rare bigram precision',
        targetAccuracy: 93,
        text: 'juxtaposition quintessential phenomenon kaleidoscope idiosyncrasy thermodynamics metamorphosis zeitgeist'
    },
    // 9. Accuracy Training
    {
        id: 'acc-1',
        category: 'accuracy',
        level: 'Intermediate',
        title: 'Zero-Error Precision Drill',
        description: 'Slow down deliberately and aim for 98%+ accuracy on mixed words.',
        targetSkill: '98% target accuracy',
        targetAccuracy: 98,
        text: 'precision builds lasting speed every careful keystroke reduces wasted corrections and improves rhythm'
    },
    {
        id: 'acc-2',
        category: 'accuracy',
        level: 'Advanced',
        title: 'Similar-Word Discrimination',
        description: 'Avoid autopilot errors on visually similar word pairs.',
        targetSkill: 'Look-ahead reading',
        targetAccuracy: 97,
        text: 'form from quiet quite their there angel angle trail trial adapt adopt loose lose affect effect'
    },
    // 10. Speed Training
    {
        id: 'spd-1',
        category: 'speed',
        level: 'Advanced',
        title: 'Burst Cadence Sprint',
        description: 'Push finger velocity on short, rhythmic alternating-hand words.',
        targetSkill: 'High WPM burst speed',
        targetAccuracy: 93,
        text: 'and the for with work make time look good hand play turn move fast pace rush flow peak'
    },
    {
        id: 'spd-2',
        category: 'speed',
        level: 'Advanced',
        title: 'Sustained Tempo Endurance',
        description: 'Maintain consistent WPM without mid-test drops across longer text.',
        targetSkill: 'Consistent WPM tempo',
        targetAccuracy: 95,
        text: 'steady rhythm beats frantic bursts when you keep your eyes two words ahead and relax your shoulders'
    },
    // 11. Custom Text Practice
    {
        id: 'cust-1',
        category: 'custom-practice',
        level: 'Custom',
        title: 'Custom Text Drill',
        description: 'Practice using your saved custom text or paste new study material.',
        targetSkill: 'Personalized material',
        targetAccuracy: 94,
        text: ''
    }
];

export function getEmptyPracticeProgress() {
    return {
        completedLessons: {}, // { lessonId: { completed, bestWpm, bestAccuracy, attempts, lastPracticed } }
        totalSessions: 0,
        bestWpm: 0,
        accuracySum: 0,
        recentSessions: []    // [{ lessonId, title, wpm, accuracy, date }]
    };
}

export function mergeMistakeProfile(existingProfile = {}, sessionMistakes = {}) {
    const merged = { ...(existingProfile || {}) };
    if (!sessionMistakes || typeof sessionMistakes !== 'object') return merged;

    for (const [char, count] of Object.entries(sessionMistakes)) {
        const n = Number(count) || 0;
        if (n > 0) {
            merged[char] = (Number(merged[char]) || 0) + n;
        }
    }
    return merged;
}

export function applyPracticeResult(progress, { lessonId, title, wpm, accuracy, targetAccuracy = 90 }) {
    const base = progress && typeof progress === 'object'
        ? {
            ...getEmptyPracticeProgress(),
            ...progress,
            completedLessons: { ...(progress.completedLessons || {}) },
            recentSessions: Array.isArray(progress.recentSessions) ? [...progress.recentSessions] : []
        }
        : getEmptyPracticeProgress();

    const safeWpm = Math.max(0, Number(wpm) || 0);
    const safeAcc = Math.max(0, Math.min(100, Number(accuracy) || 0));

    base.totalSessions += 1;
    if (safeWpm > base.bestWpm) base.bestWpm = safeWpm;
    base.accuracySum += safeAcc;

    if (lessonId) {
        const prev = base.completedLessons[lessonId] || {
            completed: false,
            bestWpm: 0,
            bestAccuracy: 0,
            attempts: 0
        };
        const passed = safeAcc >= (Number(targetAccuracy) || 90);
        base.completedLessons[lessonId] = {
            completed: prev.completed || passed,
            bestWpm: Math.max(prev.bestWpm, safeWpm),
            bestAccuracy: Math.max(prev.bestAccuracy, safeAcc),
            attempts: prev.attempts + 1,
            lastPracticed: new Date().toLocaleDateString()
        };
    }

    base.recentSessions.unshift({
        lessonId: lessonId || 'adaptive',
        title: title || 'Practice Drill',
        wpm: safeWpm,
        accuracy: safeAcc,
        date: new Date().toLocaleDateString()
    });
    if (base.recentSessions.length > 20) {
        base.recentSessions = base.recentSessions.slice(0, 20);
    }

    return base;
}

export function computePracticeSummary(progress) {
    const p = progress || getEmptyPracticeProgress();
    const totalLessons = PRACTICE_LESSONS.length;
    const completedCount = Object.values(p.completedLessons || {}).filter(l => l && l.completed).length;
    const avgAccuracy = p.totalSessions > 0 ? Math.round(p.accuracySum / p.totalSessions) : 100;

    return {
        completedCount,
        totalLessons,
        totalSessions: p.totalSessions || 0,
        bestWpm: p.bestWpm || 0,
        avgAccuracy
    };
}

/**
 * Deterministic local adaptive exercise generator based on real mistyped character history.
 */
export function generateAdaptiveExercise({
    mistakeProfile = {},
    wordBanks = { easy: [], medium: [], hard: [] },
    wordCount = 24
} = {}) {
    const sortedMistakes = Object.entries(mistakeProfile || {})
        .filter(([char, count]) => char !== ' ' && Number(count) > 0)
        .sort((a, b) => b[1] - a[1]);

    const weakKeys = sortedMistakes.slice(0, 4).map(([k]) => k.toLowerCase());
    const allWords = [
        ...(wordBanks.easy || []),
        ...(wordBanks.medium || []),
        ...(wordBanks.hard || [])
    ];

    if (weakKeys.length === 0 || allWords.length === 0) {
        return {
            isPersonalized: false,
            weakKeys: [],
            reason: 'No mistyped key history recorded yet — running balanced warmup drill.',
            text: 'practice steady rhythm across home top and bottom rows while keeping eyes ahead of the caret'
        };
    }

    // Score words by how many weak keys they contain
    const matchingWords = [];
    for (let i = 0; i < allWords.length; i++) {
        const w = allWords[i];
        let hits = 0;
        for (let k = 0; k < weakKeys.length; k++) {
            if (w.toLowerCase().includes(weakKeys[k])) hits++;
        }
        if (hits > 0) {
            matchingWords.push({ word: w, hits });
        }
    }

    matchingWords.sort((a, b) => b.hits - a.hits);
    const pool = matchingWords.slice(0, 40).map(item => item.word);

    const selected = [];
    if (pool.length > 0) {
        for (let i = 0; i < wordCount; i++) {
            selected.push(pool[i % pool.length]);
        }
    } else {
        // Fallback deterministic drill using weak keys directly
        for (let i = 0; i < wordCount; i++) {
            const k = weakKeys[i % weakKeys.length];
            selected.push(`${k}${k}${weakKeys[(i + 1) % weakKeys.length]}`);
        }
    }

    return {
        isPersonalized: true,
        weakKeys,
        reason: `Targeting your most mistyped keys: ${weakKeys.map(k => k.toUpperCase()).join(', ')}`,
        text: selected.join(' ')
    };
}
