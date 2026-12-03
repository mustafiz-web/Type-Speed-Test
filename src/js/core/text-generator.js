/**
 * FlashType — Word & Quote Text Generator
 */

import { engineConfig } from './app-state.js';

export const wordBanks = {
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

export const quoteBanks = {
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

export function getRandomWord(difficulty) {
    const list = wordBanks[difficulty] || wordBanks.medium;
    return list[Math.floor(Math.random() * list.length)];
}

export function generateWords(count, difficulty, withPunctuation, withNumbers) {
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

export function getRandomQuote(category) {
    let pool = [];
    if (category === 'all' || !quoteBanks[category]) {
        pool = [...quoteBanks.short, ...quoteBanks.medium, ...quoteBanks.long];
    } else {
        pool = quoteBanks[category];
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return cleanCustomText(selected.text);
}

export function cleanCustomText(text) {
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

export function generateTestContent() {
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
