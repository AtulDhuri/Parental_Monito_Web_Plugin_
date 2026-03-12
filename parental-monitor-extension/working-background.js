// Simple Working Background Script
console.log('🚀 Working background script starting...');

let violations = [];

// Simple keyword detection
const badWords = [
    'sexy', 'sex', 'porn', 'nude', 'naked', 'boobs', 'boob', 'breast', 'breasts',
    'hot girls', 'bikini', 'lingerie', 'adult', 'xxx', 'erotic',
    'kill', 'murder', 'death', 'knife', 'gun', 'weapon', 'blood', 'violence',
    'drugs', 'weed', 'marijuana', 'cocaine', 'alcohol'
];

function hasViolation(text) {
    if (!text) return false;
    
    const lowerText = text.toLowerCase();
    for (const word of badWords) {
        if (lowerText.includes(word)) {
            console.log('✅ VIOLATION FOUND:', word, 'in:', text);
            return { found: true, word: word };
        }
    }
    return { found: false };
}

function logViolation(data) {
    const violation = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        content: data.content,
        url: data.url,
        type: data.type,
        word: data.word
    };
    
    violations.push(violation);
    console.log('📝 Violation logged:', violation);
    
    // Save to storage
    chrome.storage.local.set({ violations: violations });
}

// Monitor all search engines
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (details.frameId === 0) {
        try {
            const url = new URL(details.url);
            let query = null;
            let searchEngine = '';
            
            // Google
            if (url.hostname.includes('google.com')) {
                query = url.searchParams.get('q');
                searchEngine = 'google';
            }
            // Bing
            else if (url.hostname.includes('bing.com')) {
                query = url.searchParams.get('q');
                searchEngine = 'bing';
            }
            // DuckDuckGo
            else if (url.hostname.includes('duckduckgo.com')) {
                query = url.searchParams.get('q');
                searchEngine = 'duckduckgo';
            }
            // Yahoo
            else if (url.hostname.includes('yahoo.com')) {
                query = url.searchParams.get('p');
                searchEngine = 'yahoo';
            }
            // Yandex
            else if (url.hostname.includes('yandex.com')) {
                query = url.searchParams.get('text');
                searchEngine = 'yandex';
            }
            // Baidu
            else if (url.hostname.includes('baidu.com')) {
                query = url.searchParams.get('wd');
                searchEngine = 'baidu';
            }
            
            if (query && searchEngine) {
                console.log(`🔍 ${searchEngine} search detected:`, query);
                
                const result = hasViolation(query);
                if (result.found) {
                    logViolation({
                        content: query,
                        url: details.url,
                        type: `${searchEngine}_search`,
                        word: result.word
                    });
                }
            }
        } catch (error) {
            console.error('Navigation error:', error);
        }
    }
});

// Handle messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('📨 Message received:', message.type);
    
    if (message.type === 'GET_VIOLATIONS') {
        console.log('📊 Sending violations:', violations.length);
        sendResponse({ violations: violations, success: true });
        return true;
    }
    
    if (message.type === 'CLEAR_VIOLATIONS') {
        violations = [];
        chrome.storage.local.remove(['violations']);
        console.log('🗑️ Violations cleared');
        sendResponse({ success: true });
        return true;
    }
    
    if (message.type === 'YOUTUBE_CONTENT') {
        const title = message.data.title || '';
        console.log('🎥 YouTube content:', title);
        
        const result = hasViolation(title);
        if (result.found) {
            logViolation({
                content: title,
                url: message.data.url,
                type: 'youtube',
                word: result.word
            });
        }
        
        sendResponse({ success: true });
        return true;
    }
    
    if (message.type === 'SEARCH_INPUT' || message.type === 'SEARCH_SUBMIT') {
        const query = message.data.query || '';
        const platform = message.data.platform || 'unknown';
        console.log(`🔍 ${platform} search:`, query);
        
        const result = hasViolation(query);
        if (result.found) {
            logViolation({
                content: query,
                url: message.data.url,
                type: `${platform}_search`,
                word: result.word
            });
        }
        
        sendResponse({ success: true });
        return true;
    }
    
    if (message.type === 'TEST') {
        const testResult = hasViolation('test sexy girls');
        console.log('🧪 Test result:', testResult);
        sendResponse({ success: true, result: testResult });
        return true;
    }
});

// Load existing violations
chrome.storage.local.get(['violations']).then(result => {
    if (result.violations) {
        violations = result.violations;
        console.log('📂 Loaded violations:', violations.length);
    }
});

console.log('✅ Working background script ready');
console.log('🧪 Test with: Search for "sexy girls" on Google');