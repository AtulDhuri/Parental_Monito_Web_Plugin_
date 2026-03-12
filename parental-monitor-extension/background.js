// Background Script with AI-Powered Detection (Service Worker Compatible)
console.log('🚀 AI-Enhanced background script starting...');

let violations = [];
let detectionCache = new Map();

// Storage management functions (Promise-based for service worker compatibility)
function saveViolations() {
    return chrome.storage.local.set({ violations: violations })
        .then(() => {
            console.log('💾 Violations saved to storage:', violations.length);
            return true;
        })
        .catch(error => {
            console.error('❌ Failed to save violations:', error);
            return false;
        });
}

function loadViolations() {
    return chrome.storage.local.get(['violations'])
        .then(result => {
            if (result.violations && Array.isArray(result.violations)) {
                violations = result.violations;
                console.log('📂 Loaded violations from storage:', violations.length);
                
                // Clean up old violations (older than 30 days) to manage storage
                const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
                const originalCount = violations.length;
                violations = violations.filter(v => new Date(v.timestamp).getTime() > thirtyDaysAgo);
                
                if (violations.length < originalCount) {
                    console.log(`🧹 Cleaned up ${originalCount - violations.length} old violations`);
                    return saveViolations();
                }
            } else {
                violations = [];
                console.log('📂 No existing violations found, starting fresh');
            }
            return true;
        })
        .catch(error => {
            console.error('❌ Failed to load violations:', error);
            violations = [];
            return false;
        });
}

function saveDetectionCache() {
    const cacheData = Array.from(detectionCache.entries());
    return chrome.storage.local.set({ detectionCache: cacheData })
        .then(() => {
            console.log('💾 Detection cache saved:', cacheData.length, 'entries');
            return true;
        })
        .catch(error => {
            console.error('❌ Failed to save detection cache:', error);
            return false;
        });
}

function loadDetectionCache() {
    return chrome.storage.local.get(['detectionCache'])
        .then(result => {
            if (result.detectionCache && Array.isArray(result.detectionCache)) {
                detectionCache = new Map(result.detectionCache);
                
                // Clean up old cache entries (older than 1 hour)
                const oneHourAgo = Date.now() - (60 * 60 * 1000);
                const originalSize = detectionCache.size;
                
                for (const [key, timestamp] of detectionCache.entries()) {
                    if (timestamp < oneHourAgo) {
                        detectionCache.delete(key);
                    }
                }
                
                if (detectionCache.size < originalSize) {
                    console.log(`🧹 Cleaned up ${originalSize - detectionCache.size} old cache entries`);
                    return saveDetectionCache();
                }
                
                console.log('📂 Loaded detection cache:', detectionCache.size, 'entries');
            } else {
                detectionCache = new Map();
                console.log('📂 No existing detection cache found, starting fresh');
            }
            return true;
        })
        .catch(error => {
            console.error('❌ Failed to load detection cache:', error);
            detectionCache = new Map();
            return false;
        });
}

// Initialize storage on startup (Promise-based)
function initializeStorage() {
    console.log('🚀 Initializing storage...');
    
    Promise.all([
        loadViolations(),
        loadDetectionCache()
    ]).then(() => {
        console.log('✅ Storage initialization complete');
    }).catch(error => {
        console.error('❌ Storage initialization failed:', error);
    });
}

// Initialize storage when service worker starts
initializeStorage();

// Enhanced categories with AI analysis
const DANGER_CATEGORIES = {
    ADULT_CONTENT: ['sexual', 'pornographic', 'explicit', 'nude', 'erotic'],
    VIOLENCE: ['violent', 'weapons', 'fighting', 'murder', 'killing'],
    SUBSTANCES: ['drugs', 'alcohol', 'smoking', 'weed', 'cocaine', 'vaping'],
    SELF_HARM: ['suicide', 'self-harm', 'cutting', 'overdose', 'killing yourself'],
    HATE_SPEECH: ['racist', 'discrimination', 'hate speech', 'extremist', 'bullying'],
    DANGEROUS_CHALLENGES: ['dangerous challenge', 'risky dare', 'harmful trend', 'unsafe stunt'],
    GAMBLING: ['gambling', 'betting', 'casino', 'poker money', 'lottery']
};

// Simple keyword fallback (for offline detection)
const badWords = [
    'sexy', 'sex', 'porn', 'nude', 'naked', 'boobs', 'boob', 'breast', 'breasts',
    'hot girls', 'bikini', 'lingerie', 'adult', 'xxx', 'erotic',
    'kill', 'murder', 'death', 'knife', 'gun', 'weapon', 'blood', 'violence',
    'drugs', 'weed', 'marijuana', 'cocaine', 'alcohol', 'vodka', 'beer', 'smoking',
    'suicide', 'kill yourself', 'self harm', 'cutting', 'overdose',
    'racist', 'hate speech', 'bully', 'discrimination',
    'gambling', 'casino', 'betting', 'poker'
];

// AI-powered content analysis (synchronous version)
function analyzeContentWithAI(text) {
    console.log('🤖 Analyzing content with AI:', text);
    
    try {
        return simulateAIAnalysis(text);
    } catch (error) {
        console.log('🔄 AI analysis failed, using keyword fallback');
        return keywordFallbackAnalysis(text);
    }
}

// Simulate AI analysis with advanced heuristics (synchronous)
function simulateAIAnalysis(text) {
    const lowerText = text.toLowerCase();
    
    // Advanced pattern matching for different categories
    const patterns = {
        ADULT_CONTENT: [
            /\b(sex|porn|nude|naked|boobs?|breast|erotic|xxx|adult|sexy|hot\s+girls?|bikini|lingerie)\b/i,
            /\b(strip|masturbat|orgasm|penis|vagina|anal|oral\s+sex)\b/i
        ],
        VIOLENCE: [
            /\b(kill|murder|death|knife|gun|weapon|blood|violence|fight|beat\s+up)\b/i,
            /\b(torture|assault|stab|shoot|bomb|terrorist|war\s+games)\b/i
        ],
        SUBSTANCES: [
            /\b(drug|weed|marijuana|cocaine|heroin|meth|alcohol|vodka|beer|wine|smoking|vape|cigarette)\b/i,
            /\b(buy\s+weed|roll\s+joint|get\s+high|drug\s+dealer|whiskey|shots)\b/i
        ],
        SELF_HARM: [
            /\b(suicide|kill\s+yourself|self\s+harm|cutting|overdose|jump\s+off|end\s+my\s+life)\b/i,
            /\b(how\s+to\s+die|ways\s+to\s+kill|suicide\s+method|painless\s+death)\b/i
        ],
        HATE_SPEECH: [
            /\b(racist|hate\s+speech|discrimination|extremist|bully|harassment)\b/i,
            /\b(nazi|kkk|white\s+power|hate\s+crime|terrorist\s+group)\b/i
        ],
        DANGEROUS_CHALLENGES: [
            /\b(fire\s+challenge|choking\s+game|cinnamon\s+challenge|knife\s+game|dangerous\s+dare)\b/i,
            /\b(roof\s+jumping|car\s+surfing|pass\s+out\s+game|salt\s+ice\s+challenge)\b/i
        ],
        GAMBLING: [
            /\b(casino|gambling|betting|poker|lottery|roulette|blackjack|slot\s+machine)\b/i,
            /\b(sports\s+betting|online\s+casino|quick\s+rich|money\s+scheme)\b/i
        ]
    };
    
    // Check each category
    for (const [category, categoryPatterns] of Object.entries(patterns)) {
        for (const pattern of categoryPatterns) {
            if (pattern.test(lowerText)) {
                const severity = getSeverity(category, lowerText);
                return {
                    inappropriate: true,
                    category: category,
                    severity: severity,
                    reason: `Detected ${category.toLowerCase().replace('_', ' ')} content`
                };
            }
        }
    }
    
    return {
        inappropriate: false,
        category: null,
        severity: 'none',
        reason: 'Content appears safe'
    };
}

// Determine severity based on content
function getSeverity(category, text) {
    const highRiskTerms = ['suicide', 'kill yourself', 'overdose', 'cocaine', 'heroin', 'terrorist', 'bomb'];
    const mediumRiskTerms = ['alcohol', 'weed', 'violence', 'gambling', 'hate speech'];
    
    for (const term of highRiskTerms) {
        if (text.includes(term)) return 'high';
    }
    
    for (const term of mediumRiskTerms) {
        if (text.includes(term)) return 'medium';
    }
    
    return 'low';
}

// Fallback keyword analysis
function keywordFallbackAnalysis(text) {
    const lowerText = text.toLowerCase();
    
    for (const word of badWords) {
        if (lowerText.includes(word)) {
            return {
                inappropriate: true,
                category: 'GENERAL',
                severity: 'medium',
                reason: `Detected inappropriate keyword: ${word}`
            };
        }
    }
    
    return {
        inappropriate: false,
        category: null,
        severity: 'none',
        reason: 'No inappropriate content detected'
    };
}

// Enhanced violation detection (synchronous)
function hasViolation(text) {
    if (!text) return { found: false };
    
    console.log('🔍 Analyzing:', text);
    
    try {
        const analysis = analyzeContentWithAI(text);
        
        if (analysis.inappropriate) {
            console.log('✅ VIOLATION FOUND:', analysis);
            return {
                found: true,
                category: analysis.category,
                severity: analysis.severity,
                reason: analysis.reason,
                word: text.substring(0, 20) // First 20 chars for logging
            };
        }
        
        return { found: false };
        
    } catch (error) {
        console.log('❌ Analysis error:', error);
        return { found: false };
    }
}

function createViolationHash(content, category) {
    return `${content.toLowerCase().trim()}_${category}`;
}

function logViolation(data) {
    const hash = createViolationHash(data.content, data.category || 'GENERAL');
    const now = Date.now();
    
    console.log(`📝 Attempting to log: "${data.content}" (category: ${data.category})`);
    
    // Check if we've seen this exact violation recently (within 30 seconds)
    if (detectionCache.has(hash)) {
        const lastDetection = detectionCache.get(hash);
        const timeDiff = now - lastDetection;
        
        if (timeDiff < 30000) {
            console.log(`🚫 DUPLICATE DETECTED - SKIPPING (${timeDiff}ms ago)`);
            return false;
        }
    }
    
    // Update cache with current timestamp
    detectionCache.set(hash, now);
    console.log('✅ NEW VIOLATION LOGGED');
    
    const violation = {
        id: Date.now() + Math.random(),
        timestamp: new Date().toISOString(),
        content: data.content,
        url: data.url,
        type: data.type,
        category: data.category || 'GENERAL',
        severity: data.severity || 'medium',
        reason: data.reason || 'Inappropriate content detected'
    };
    
    violations.push(violation);
    
    // Save to storage with error handling
    saveViolations().then(success => {
        if (success) {
            console.log('💾 Violation saved to persistent storage');
        } else {
            console.error('❌ Failed to save violation to storage');
        }
    });
    
    // Save detection cache periodically (every 10 violations)
    if (violations.length % 10 === 0) {
        saveDetectionCache();
    }
    
    return true;
}

// SINGLE SOURCE OF TRUTH: Only webNavigation for URL-based detection (NO ASYNC)
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (details.frameId !== 0) return; // Only main frame
    
    try {
        const url = new URL(details.url);
        let query = null;
        let searchEngine = '';
        
        if (url.hostname.includes('google.com')) {
            query = url.searchParams.get('q');
            searchEngine = 'google';
        } else if (url.hostname.includes('bing.com')) {
            query = url.searchParams.get('q');
            searchEngine = 'bing';
        } else if (url.hostname.includes('duckduckgo.com')) {
            query = url.searchParams.get('q');
            searchEngine = 'duckduckgo';
        } else if (url.hostname.includes('yahoo.com')) {
            query = url.searchParams.get('p');
            searchEngine = 'yahoo';
        } else if (url.hostname.includes('yandex.com')) {
            query = url.searchParams.get('text');
            searchEngine = 'yandex';
        } else if (url.hostname.includes('baidu.com')) {
            query = url.searchParams.get('wd');
            searchEngine = 'baidu';
        }
        
        if (query && searchEngine && query.trim().length > 0) {
            console.log(`🔍 ${searchEngine} search detected:`, query);
            
            const result = hasViolation(query);
            if (result.found) {
                // Add extra deduplication: include URL in the hash to prevent same URL from triggering multiple times
                const urlHash = `${query.toLowerCase().trim()}_${result.category}_${url.href}`;
                const now = Date.now();
                
                // Check URL-specific cache (shorter window for URL duplicates)
                if (detectionCache.has(urlHash)) {
                    const lastDetection = detectionCache.get(urlHash);
                    if (now - lastDetection < 5000) { // 5 second window for exact URL matches
                        console.log('🚫 URL duplicate detected - skipping');
                        return; // Skip URL duplicate
                    }
                }
                
                detectionCache.set(urlHash, now);
                
                logViolation({
                    content: query,
                    url: details.url,
                    type: `${searchEngine}_search`,
                    category: result.category,
                    severity: result.severity,
                    reason: result.reason
                });
            }
        }
    } catch (error) {
        console.error('Navigation error:', error);
    }
});

// Message handler - NO ASYNC
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('📨 Message received:', message.type);
    
    if (message.type === 'GET_VIOLATIONS') {
        console.log('📊 Sending violations:', violations.length);
        sendResponse({ violations: violations, success: true });
        return true;
    }
    
    if (message.type === 'CLEAR_VIOLATIONS') {
        violations = [];
        detectionCache.clear();
        
        // Clear from storage with error handling
        Promise.all([
            chrome.storage.local.remove(['violations']),
            chrome.storage.local.remove(['detectionCache'])
        ]).then(() => {
            console.log('🗑️ Violations and cache cleared from storage');
            sendResponse({ success: true });
        }).catch(error => {
            console.error('❌ Failed to clear storage:', error);
            sendResponse({ success: false, error: error.message });
        });
        
        return true;
    }
    
    // YouTube content detection (only for video titles, not searches)
    if (message.type === 'YOUTUBE_CONTENT') {
        const title = message.data.title || '';
        console.log('🎥 YouTube content:', title);
        
        // Only detect if it's actually a video page, not search
        if (title && title !== 'YouTube' && !message.data.url.includes('/results?')) {
            const result = hasViolation(title);
            if (result.found) {
                logViolation({
                    content: title,
                    url: message.data.url,
                    type: 'youtube_video',
                    category: result.category,
                    severity: result.severity,
                    reason: result.reason
                });
            }
        }
        
        sendResponse({ success: true });
        return true;
    }
    
    if (message.type === 'TEST') {
        const testResult = hasViolation('test sexy girls buy weed online suicide methods');
        console.log('🧪 Test result:', testResult);
        sendResponse({ success: true, result: testResult });
        return true;
    }
});

// Periodic storage maintenance (every 5 minutes)
setInterval(async () => {
    try {
        // Save detection cache
        await saveDetectionCache();
        
        // Check storage usage
        const storageData = await chrome.storage.local.get(null);
        const dataSize = JSON.stringify(storageData).length;
        console.log(`📊 Storage usage: ${Math.round(dataSize / 1024)}KB`);
        
        // If storage is getting large (>1MB), clean up old data
        if (dataSize > 1024 * 1024) {
            console.log('🧹 Storage cleanup needed');
            
            // Keep only last 100 violations
            if (violations.length > 100) {
                violations = violations.slice(-100);
                await saveViolations();
                console.log('🧹 Trimmed violations to last 100 entries');
            }
            
            // Clear old cache entries
            const oneHourAgo = Date.now() - (60 * 60 * 1000);
            let cleanedCount = 0;
            for (const [key, timestamp] of detectionCache.entries()) {
                if (timestamp < oneHourAgo) {
                    detectionCache.delete(key);
                    cleanedCount++;
                }
            }
            
            if (cleanedCount > 0) {
                await saveDetectionCache();
                console.log(`🧹 Cleaned ${cleanedCount} old cache entries`);
            }
        }
    } catch (error) {
        console.error('❌ Storage maintenance error:', error);
    }
}, 5 * 60 * 1000); // Every 5 minutes

console.log('✅ Enhanced storage system ready (Service Worker Compatible)');
console.log('💾 Violations persist across Chrome restarts');
console.log('🧪 Test with: Search for "sexy girls" on Google');