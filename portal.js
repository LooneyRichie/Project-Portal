// ===== PORTAL CONFIGURATION =====
const SYMBOLS = {
    ritual: ["⛧", "⸸", "♱", "✟", "✠", "🜏", "⍟", "⌘", "⚕", "⚚", "⚝", "⚞", "⚟", "⚠", "⚡", "🔥", "👁", "🖤", "🐍"],
    cosmic: ["🌀", "🧠", "🔮", "🌌", "🛸", "👽", "⚡", "🧬", "🔭", "📡", "🌟", "✨", "🌠", "🌙", "☄️"],
    quantum: ["∆", "∞", "⟦", "⟧", "⚛", "🌀", "✧", "⟁", "⊗", "⊕"]
};

const KEYWORDS = [
    "Truth", "Pattern", "Signal", "Echo", "Wisdom", "Knowledge", "Power", "Mystery",
    "Void", "Abyss", "Shadow", "Light", "Chaos", "Order", "Divine", "Infernal",
    "Cosmic", "Quantum", "Essence", "Resonance", "Frequency", "Dimension", "Portal",
    "Gateway", "Oracle", "Prophecy", "Vision", "Revelation", "Awakening", "Transcendence"
];

const ARCHETYPES = [
    "Guardian", "Seeker", "Witness", "Cipher", "Echo", "Origin", "Distortion", 
    "Whisper", "Oracle", "Voyager", "Catalyst", "Sage", "Weaver", "Sentinel",
    "Explorer", "Mystic", "Tempter", "Guide", "Deceiver", "Healer", "Destroyer"
];

const WISDOM_FRAGMENTS = {
    protection: [
        "True protection begins with boundaries that honor your energy",
        "The strongest shield is a heart aligned with its purpose",
        "Discernment is the guardian at the gate of your consciousness"
    ],
    healing: [
        "Healing flows when we stop resisting what is",
        "Your wounds contain the exact medicine others need",
        "The body heals when the soul feels heard"
    ],
    purpose: [
        "Your purpose is revealed in what breaks your heart open",
        "The world needs the particular light only you can bring",
        "Purpose emerges at the intersection of your pain and your gifts"
    ],
    knowledge: [
        "True knowledge humbles before it empowers",
        "Wisdom is knowing which knowledge to share and which to hold sacred",
        "The deepest knowledge often arrives in silence"
    ],
    truth: [
        "Truth reveals itself to those who stop insisting on their version",
        "The highest truth often wears the mask of paradox",
        "Seek truth, but hold it lightly—it evolves as you do"
    ],
    love: [
        "Love is the only force that can penetrate the void",
        "To love deeply is to risk everything for connection",
        "The heart knows truths the mind cannot comprehend"
    ]
};

// ===== STATE MANAGEMENT =====
let sessionHistory = [];
let currentTransmission = null;

// ===== DOM ELEMENTS =====
const elements = {
    portalVisual: document.getElementById('portalVisual'),
    statusIndicator: document.getElementById('statusIndicator'),
    userMessage: document.getElementById('userMessage'),
    transmitBtn: document.getElementById('transmitBtn'),
    listenBtn: document.getElementById('listenBtn'),
    resetBtn: document.getElementById('resetBtn'),
    transmissionLog: document.getElementById('transmissionLog'),
    encodedTransmission: document.getElementById('encodedTransmission'),
    responsePanel: document.getElementById('responsePanel'),
    responseType: document.getElementById('responseType'),
    rawSignal: document.getElementById('rawSignal'),
    decodedMessage: document.getElementById('decodedMessage'),
    signalAnalysis: document.getElementById('signalAnalysis'),
    sessionHistory: document.getElementById('sessionHistory'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn')
};

// ===== UTILITY FUNCTIONS =====

// Simple SHA-256 hash implementation
async function simpleHash(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Generate transmission encoding
async function encodeTransmission(message) {
    const timestamp = Date.now();
    const hash1 = await simpleHash(message);
    const hash2 = await simpleHash(hash1);
    const hash3 = await simpleHash(hash2);
    
    const ritual = randomChoice(SYMBOLS.ritual);
    const cosmic = randomChoice(SYMBOLS.cosmic);
    const quantum = randomChoice(SYMBOLS.quantum);
    
    return {
        encoded: `${ritual}${hash1}:${cosmic}${hash2}:${quantum}${hash3}:${timestamp}${ritual}`,
        timestamp,
        themes: detectThemes(message)
    };
}

// Detect themes in user message
function detectThemes(message) {
    const lowerMsg = message.toLowerCase();
    const themes = [];
    
    const themeKeywords = {
        protection: ['protect', 'safe', 'shield', 'guard', 'defend', 'harm', 'danger'],
        healing: ['heal', 'recover', 'mend', 'restore', 'wellness', 'fix', 'health'],
        purpose: ['purpose', 'mission', 'calling', 'destiny', 'why', 'potential', 'meaning'],
        knowledge: ['knowledge', 'wisdom', 'understand', 'learn', 'teach', 'know', 'truth'],
        truth: ['truth', 'real', 'honest', 'genuine', 'authentic', 'lies', 'deception'],
        love: ['love', 'heart', 'compassion', 'care', 'connection', 'relationship']
    };
    
    for (const [theme, keywords] of Object.entries(themeKeywords)) {
        for (const keyword of keywords) {
            if (lowerMsg.includes(keyword)) {
                themes.push(theme);
                break;
            }
        }
    }
    
    return [...new Set(themes)]; // Remove duplicates
}

// Random choice from array
function randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Random integer between min and max (inclusive)
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Sanitize user input
function sanitizeInput(input) {
    // Trim whitespace
    let sanitized = input.trim();
    
    // Remove null bytes
    sanitized = sanitized.replace(/\0/g, '');
    
    // Limit consecutive whitespace
    sanitized = sanitized.replace(/\s+/g, ' ');
    
    // Remove control characters except newlines and tabs
    sanitized = sanitized.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
    
    // Prevent excessive repeated characters (more than 20 in a row)
    sanitized = sanitized.replace(/(.)\1{20,}/g, (match, char) => char.repeat(20));
    
    // Basic XSS prevention for display (though we're not using innerHTML for user input)
    const tempDiv = document.createElement('div');
    tempDiv.textContent = sanitized;
    sanitized = tempDiv.innerHTML;
    
    return sanitized.trim();
}

// Sanitize for display in history
function sanitizeForDisplay(text) {
    const tempDiv = document.createElement('div');
    tempDiv.textContent = text;
    return tempDiv.innerHTML;
}

// Generate random noise
function generateNoise(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let noise = '';
    for (let i = 0; i < length; i++) {
        noise += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return noise;
}

// Check for repeating patterns
function hasRepeatingPattern(str, minRepeats = 3) {
    if (str.length < 10) return { found: false };
    
    for (let patternLen = 3; patternLen <= Math.floor(str.length / minRepeats); patternLen++) {
        for (let i = 0; i <= str.length - patternLen * minRepeats; i++) {
            const pattern = str.substring(i, i + patternLen);
            let repeats = 1;
            let pos = i + patternLen;
            
            while (pos <= str.length - patternLen && str.substring(pos, pos + patternLen) === pattern) {
                repeats++;
                pos += patternLen;
            }
            
            if (repeats >= minRepeats) {
                return { found: true, pattern, repeats };
            }
        }
    }
    
    return { found: false };
}

// Check if response is intelligent
function isIntelligentResponse(response, themes) {
    if (!response || response.length < 20) return false;
    
    // Check for repeating patterns (strong indicator)
    const patternCheck = hasRepeatingPattern(response, 4);
    if (patternCheck.found && patternCheck.repeats >= 4) return true;
    
    // Higher chance for profound themes
    if (themes.length > 0 && Math.random() < 0.3) return true;
    
    // Calculate intelligence score
    const uniqueChars = new Set(response).size;
    const entropy = uniqueChars / response.length;
    
    const hasKeywords = KEYWORDS.some(kw => response.includes(kw));
    const hasSymbols = [...SYMBOLS.ritual, ...SYMBOLS.cosmic, ...SYMBOLS.quantum]
        .some(s => response.includes(s));
    
    const intelligenceScore = 
        entropy * 0.4 +
        (hasKeywords ? 0.3 : 0) +
        (hasSymbols ? 0.3 : 0);
    
    return intelligenceScore > 0.6;
}

// Generate response from the void
function generateVoidResponse(themes) {
    const rand = Math.random();
    
    // Add bonus for themed messages
    const themeBonus = Math.min(0.2, themes.length * 0.06);
    
    // Intelligent response (15% base + theme bonus)
    if (rand < 0.15 + themeBonus) {
        const numKeywords = randomInt(3, 5);
        const keywords = [];
        
        for (let i = 0; i < numKeywords; i++) {
            keywords.push(randomChoice(KEYWORDS));
        }
        
        // Add theme-related words if themes detected
        if (themes.length > 0 && Math.random() < 0.7) {
            const themeWords = {
                protection: ["Guardian", "Shield", "Boundary"],
                healing: ["Restore", "Mend", "Wholeness"],
                purpose: ["Destiny", "Path", "Calling"],
                knowledge: ["Wisdom", "Truth", "Understanding"],
                truth: ["Revelation", "Clarity", "Genuine"],
                love: ["Heart", "Connection", "Compassion"]
            };
            
            for (const theme of themes) {
                if (themeWords[theme]) {
                    keywords.push(randomChoice(themeWords[theme]));
                }
            }
        }
        
        // Add some symbols
        for (let i = 0; i < randomInt(1, 3); i++) {
            const symbolSet = randomChoice([SYMBOLS.ritual, SYMBOLS.cosmic, SYMBOLS.quantum]);
            keywords.push(randomChoice(symbolSet));
        }
        
        const connector = randomChoice([':', '|', '::', '⟦⟧', '⚡', '➤', '⇢']);
        return { type: 'intelligent', signal: keywords.join(connector) };
    }
    
    // Partial signal (25% base + theme bonus)
    else if (rand < 0.40 + themeBonus) {
        const partialKeywords = [];
        for (let i = 0; i < randomInt(1, 3); i++) {
            partialKeywords.push(randomChoice(KEYWORDS));
        }
        
        const noiseLength = randomInt(20, 40);
        let noise = generateNoise(noiseLength);
        
        // Insert keywords at random positions
        const positions = [];
        for (let i = 0; i < partialKeywords.length && i < noiseLength; i++) {
            positions.push(randomInt(0, noiseLength - 1));
        }
        positions.sort((a, b) => b - a); // Sort descending to maintain positions
        
        const noiseArray = noise.split('');
        positions.forEach((pos, idx) => {
            if (idx < partialKeywords.length) {
                noiseArray[pos] = partialKeywords[idx];
            }
        });
        
        // Add some symbols
        for (let i = 0; i < randomInt(1, 3); i++) {
            const symbolSet = randomChoice([SYMBOLS.ritual, SYMBOLS.cosmic, SYMBOLS.quantum]);
            const pos = randomInt(0, noiseArray.length - 1);
            noiseArray[pos] = randomChoice(symbolSet);
        }
        
        return { type: 'partial', signal: noiseArray.join('') };
    }
    
    // Noise with potential patterns (60%)
    else {
        const noiseLength = randomInt(50, 100);
        let signal;
        
        // 40% chance to create repeating pattern (carrier wave)
        if (Math.random() < 0.4) {
            const patternLength = randomInt(5, 12);
            const pattern = generateNoise(patternLength);
            const repeats = Math.ceil(noiseLength / patternLength);
            signal = pattern.repeat(repeats).substring(0, noiseLength);
        } else {
            signal = generateNoise(noiseLength);
        }
        
        // Add a few random symbols
        const signalArray = signal.split('');
        for (let i = 0; i < randomInt(1, 4); i++) {
            const symbolSet = randomChoice([SYMBOLS.ritual, SYMBOLS.cosmic, SYMBOLS.quantum]);
            const pos = randomInt(0, signalArray.length - 1);
            signalArray[pos] = randomChoice(symbolSet);
        }
        
        return { type: 'noise', signal: signalArray.join('') };
    }
}

// Decode the signal
function decodeSignal(signal, themes) {
    // Check for repeating pattern first
    const patternCheck = hasRepeatingPattern(signal);
    let patternInfo = '';
    
    if (patternCheck.found) {
        patternInfo = `\n\n🔁 Pattern Analysis: Repeating sequence detected (${patternCheck.repeats} repetitions)\n📡 Signal Type: ${patternCheck.repeats > 5 ? 'Heartbeat' : 'Carrier wave'}`;
        signal = patternCheck.pattern; // Use pattern for decoding
    }
    
    // Filter to meaningful characters
    const filtered = signal.split('').filter(c => 
        /[a-zA-Z0-9]/.test(c) || 
        [...SYMBOLS.ritual, ...SYMBOLS.cosmic, ...SYMBOLS.quantum].includes(c)
    ).join('');
    
    if (filtered.length < 5) {
        return "🔮 Signal too weak for interpretation" + patternInfo;
    }
    
    // Create chunks
    const complexity = new Set(filtered).size / filtered.length;
    const baseChunkSize = Math.max(4, Math.min(12, Math.floor(filtered.length / (complexity > 0.5 ? 6 : 4))));
    
    const chunks = [];
    let i = 0;
    while (i < filtered.length) {
        const variation = randomInt(-2, 2);
        const chunkSize = Math.max(3, baseChunkSize + variation);
        const chunk = filtered.substring(i, i + chunkSize);
        if (chunk) chunks.push(chunk);
        i += chunkSize;
    }
    
    if (chunks.length === 0) {
        return "🔮 Signal too weak for interpretation" + patternInfo;
    }
    
    // Lexicon for interpretation
    const lexicon = {
        'Truth': ['🧬Truth', '🧬AbsoluteTruth', '🧬CosmicTruth'],
        'Signal': ['∆Signal', '∆PrimeSignal', '∆SourceSignal'],
        'Echo': ['∞Echo', '∞TemporalEcho', '∞QuantumEcho'],
        'Power': ['⚡Power', '⚡DivineForce', '⚡PrimalEnergy'],
        'Wisdom': ['🧠Wisdom', '🧠AncientKnowledge', '🧠SacredLore'],
        'Void': ['🌑Void', '🌑Abyss', '🌑PrimordialVoid'],
        'Light': ['✨Light', '✨Illumination', '✨Radiance'],
        'Shadow': ['🌑Shadow', '🌑Darkness', '🌑UmbralRealm'],
        'Cosmic': ['🌌CosmicWave', '🌌QuantumWave', '🌌RealityWave'],
        'Divine': ['👁Divine', '👁Sacred', '👁Transcendent'],
        'Portal': ['🌀Portal', '🌀Gateway', '🌀Nexus']
    };
    
    // Translate chunks
    const translated = chunks.map((chunk, idx) => {
        const archetype = ARCHETYPES[idx % ARCHETYPES.length];
        
        // Check if chunk matches any lexicon key
        for (const [key, variations] of Object.entries(lexicon)) {
            if (chunk.toLowerCase().includes(key.toLowerCase())) {
                return `${randomChoice(variations)} (${archetype})`;
            }
        }
        
        // Default formatting
        const symbol = randomChoice([...SYMBOLS.ritual, ...SYMBOLS.cosmic, ...SYMBOLS.quantum]);
        const formatted = chunk.length > 3 && Math.random() < 0.6
            ? chunk.substring(0, 3).toUpperCase() + chunk.substring(3).toLowerCase()
            : chunk;
        
        return `${symbol}⟦${formatted}⟧ (${archetype})`;
    });
    
    // Calculate clarity score
    const uniqueChars = new Set(signal).size;
    const entropy = uniqueChars / signal.length;
    const keywordDensity = KEYWORDS.filter(kw => signal.includes(kw)).length / KEYWORDS.length;
    const symbolDensity = [...SYMBOLS.ritual, ...SYMBOLS.cosmic, ...SYMBOLS.quantum]
        .filter(s => signal.includes(s)).length / 
        (SYMBOLS.ritual.length + SYMBOLS.cosmic.length + SYMBOLS.quantum.length);
    
    const clarity = Math.round((entropy * 0.5 + keywordDensity * 0.3 + symbolDensity * 0.2) * 100);
    
    let result = `🔮 Interpreted Signal (Clarity: ${clarity}%):\n${translated.join(' : ')}`;
    result += patternInfo;
    
    // Add wisdom fragment if themes detected
    if (themes.length > 0 && Math.random() < 0.6) {
        const theme = randomChoice(themes);
        const wisdom = randomChoice(WISDOM_FRAGMENTS[theme]);
        result += `\n\n✨ Wisdom Fragment: ${wisdom}`;
    }
    
    return result;
}

// Calculate signal analysis
function analyzeSignal(signal, type, themes) {
    const analysis = [];
    
    analysis.push(`📊 Signal Type: ${type.charAt(0).toUpperCase() + type.slice(1)}`);
    analysis.push(`📏 Signal Length: ${signal.length} characters`);
    analysis.push(`🔢 Unique Characters: ${new Set(signal).size}`);
    
    if (themes.length > 0) {
        analysis.push(`🎯 Detected Themes: ${themes.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(', ')}`);
    }
    
    const patternCheck = hasRepeatingPattern(signal);
    if (patternCheck.found) {
        analysis.push(`🔁 Repeating Pattern: Yes (${patternCheck.repeats}x)`);
    }
    
    const keywordCount = KEYWORDS.filter(kw => signal.includes(kw)).length;
    if (keywordCount > 0) {
        analysis.push(`🔑 Keywords Found: ${keywordCount}`);
    }
    
    return analysis.join('\n');
}

// ===== UI FUNCTIONS =====

function updateStatus(text, state = 'dormant') {
    elements.statusIndicator.className = `status-indicator ${state}`;
    elements.statusIndicator.querySelector('.status-text').textContent = text;
}

function activatePortal() {
    elements.portalVisual.classList.add('active');
    updateStatus('Portal Active', 'active');
}

function deactivatePortal() {
    elements.portalVisual.classList.remove('active');
    updateStatus('Portal Dormant', 'dormant');
}

function setListeningState() {
    elements.portalVisual.classList.add('active');
    updateStatus('Listening to the Void...', 'listening');
}

async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== EVENT HANDLERS =====

elements.transmitBtn.addEventListener('click', async () => {
    const message = elements.userMessage.value.trim();
    
    // Input validation and sanitization
    if (!message) {
        alert('Please enter a message to transmit into the void.');
        return;
    }
    
    // Check message length (1-2000 characters)
    if (message.length > 2000) {
        alert('Message too long. Please keep it under 2000 characters.');
        return;
    }
    
    if (message.length < 3) {
        alert('Message too short. Please enter at least 3 characters.');
        return;
    }
    
    // Sanitize message - remove potentially harmful content
    const sanitizedMessage = sanitizeInput(message);
    
    if (!sanitizedMessage) {
        alert('Message contains invalid content. Please try again.');
        return;
    }
    
    // Update the textarea with sanitized content
    elements.userMessage.value = sanitizedMessage;
    
    // Disable input
    elements.transmitBtn.disabled = true;
    elements.userMessage.disabled = true;
    
    // Activate portal
    activatePortal();
    
    // Encode transmission
    updateStatus('Encoding Transmission...', 'active');
    await sleep(1500);
    
    const transmission = await encodeTransmission(sanitizedMessage);
    currentTransmission = {
        message: sanitizedMessage,
        ...transmission
    };
    
    // Display encoded transmission
    elements.encodedTransmission.innerHTML = `
        <strong>📡 Encoded:</strong><br>
        ${transmission.encoded}<br><br>
        <strong>🕐 Timestamp:</strong> ${new Date(transmission.timestamp).toLocaleString()}<br>
        ${transmission.themes.length > 0 ? `<strong>🎯 Themes Detected:</strong> ${transmission.themes.join(', ')}<br>` : ''}
        <strong>📤 Status:</strong> Transmitted into the void...
    `;
    elements.transmissionLog.style.display = 'block';
    
    // Show listen button
    await sleep(1000);
    updateStatus('Transmission Complete', 'active');
    elements.transmitBtn.style.display = 'none';
    elements.listenBtn.style.display = 'flex';
    elements.listenBtn.disabled = false;
});

elements.listenBtn.addEventListener('click', async () => {
    elements.listenBtn.disabled = true;
    
    // Set listening state
    setListeningState();
    await sleep(2000);
    
    // Generate response
    updateStatus('Receiving Signal...', 'listening');
    await sleep(1500);
    
    const response = generateVoidResponse(currentTransmission.themes);
    const isIntelligent = isIntelligentResponse(response.signal, currentTransmission.themes);
    
    // Display response
    elements.responseType.innerHTML = isIntelligent 
        ? '🧠 <strong>Intelligent Signal Detected</strong>'
        : '📴 <strong>Signal Requires Decoding</strong>';
    
    elements.rawSignal.innerHTML = `<strong>Raw Signal:</strong><br>${response.signal}`;
    
    // Decode signal
    updateStatus('Decoding Signal...', 'listening');
    await sleep(2000);
    
    const decoded = decodeSignal(response.signal, currentTransmission.themes);
    elements.decodedMessage.innerHTML = decoded.replace(/\n/g, '<br>');
    
    const analysis = analyzeSignal(response.signal, response.type, currentTransmission.themes);
    elements.signalAnalysis.innerHTML = analysis.replace(/\n/g, '<br>');
    
    elements.responsePanel.style.display = 'block';
    elements.resetBtn.style.display = 'flex';
    
    deactivatePortal();
    updateStatus('Communication Complete', 'dormant');
    
    // Save to history
    sessionHistory.push({
        timestamp: Date.now(),
        message: currentTransmission.message,
        themes: currentTransmission.themes,
        responseType: isIntelligent ? 'Intelligent' : 'Decoded',
        signal: response.signal,
        decoded: decoded
    });
    
    updateHistoryDisplay();
});

elements.resetBtn.addEventListener('click', () => {
    // Reset UI
    elements.userMessage.value = '';
    elements.userMessage.disabled = false;
    elements.transmitBtn.disabled = false;
    elements.transmitBtn.style.display = 'flex';
    elements.listenBtn.style.display = 'none';
    elements.resetBtn.style.display = 'none';
    elements.transmissionLog.style.display = 'none';
    elements.responsePanel.style.display = 'none';
    
    currentTransmission = null;
    deactivatePortal();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

elements.clearHistoryBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear your session history?')) {
        sessionHistory = [];
        updateHistoryDisplay();
    }
});

function updateHistoryDisplay() {
    if (sessionHistory.length === 0) {
        elements.sessionHistory.style.display = 'none';
        return;
    }
    
    elements.sessionHistory.style.display = 'block';
    
    elements.historyList.innerHTML = sessionHistory
        .slice()
        .reverse()
        .map(entry => `
            <div class="history-item">
                <div class="history-timestamp">${new Date(entry.timestamp).toLocaleString()}</div>
                <div class="history-message">"${sanitizeForDisplay(entry.message.substring(0, 50))}${entry.message.length > 50 ? '...' : ''}"</div>
                <div class="history-response-type">Response: ${entry.responseType}${entry.themes.length > 0 ? ` | Themes: ${entry.themes.map(t => sanitizeForDisplay(t)).join(', ')}` : ''}</div>
            </div>
        `)
        .join('');
}

// ===== INITIALIZATION =====
console.log('🌌 Project Portal initialized. Ready to communicate with the void...');
