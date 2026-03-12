// Universal Content Monitor for All Search Engines and YouTube
console.log('🌐 Universal content monitor loaded on:', window.location.hostname);

// Detect current platform
const hostname = window.location.hostname;
let platform = 'unknown';

if (hostname.includes('youtube.com')) {
    platform = 'youtube';
} else if (hostname.includes('google.com')) {
    platform = 'google';
} else if (hostname.includes('bing.com')) {
    platform = 'bing';
} else if (hostname.includes('duckduckgo.com')) {
    platform = 'duckduckgo';
} else if (hostname.includes('yahoo.com')) {
    platform = 'yahoo';
} else if (hostname.includes('yandex.com')) {
    platform = 'yandex';
} else if (hostname.includes('baidu.com')) {
    platform = 'baidu';
}

console.log('🎯 Platform detected:', platform);

// YouTube specific monitoring
function checkYouTubeContent() {
    if (platform !== 'youtube') return;
    
    const title = document.title;
    if (title && title !== 'YouTube') {
        console.log('🎥 YouTube title:', title);
        
        chrome.runtime.sendMessage({
            type: 'YOUTUBE_CONTENT',
            data: {
                title: title,
                url: window.location.href
            }
        });
    }
}

// Search box monitoring for all platforms
function monitorSearchBoxes() {
    const searchSelectors = {
        google: 'input[name="q"], textarea[name="q"]',
        bing: 'input[name="q"]',
        duckduckgo: 'input[name="q"]',
        yahoo: 'input[name="p"]',
        yandex: 'input[name="text"]',
        baidu: 'input[name="wd"]',
        youtube: 'input#search, input[name="search_query"]'
    };
    
    const selector = searchSelectors[platform];
    if (!selector) return;
    
    const searchInputs = document.querySelectorAll(selector);
    
    searchInputs.forEach(input => {
        if (input.dataset.monitored) return;
        input.dataset.monitored = 'true';
        
        console.log('👀 Monitoring search input on', platform);
        
        // Monitor typing
        input.addEventListener('input', (e) => {
            const query = e.target.value;
            if (query.length > 3) {
                console.log(`🔍 ${platform} search input:`, query);
                
                chrome.runtime.sendMessage({
                    type: 'SEARCH_INPUT',
                    data: {
                        query: query,
                        platform: platform,
                        url: window.location.href
                    }
                });
            }
        });
        
        // Monitor form submission
        const form = input.closest('form');
        if (form && !form.dataset.monitored) {
            form.dataset.monitored = 'true';
            
            form.addEventListener('submit', (e) => {
                const query = input.value;
                console.log(`🚀 ${platform} search submitted:`, query);
                
                chrome.runtime.sendMessage({
                    type: 'SEARCH_SUBMIT',
                    data: {
                        query: query,
                        platform: platform,
                        url: window.location.href
                    }
                });
            });
        }
    });
}

// Initialize monitoring
function initializeMonitoring() {
    if (platform === 'youtube') {
        checkYouTubeContent();
        
        // Monitor YouTube title changes
        let lastTitle = document.title;
        setInterval(() => {
            if (document.title !== lastTitle) {
                lastTitle = document.title;
                checkYouTubeContent();
            }
        }, 2000);
    }
    
    // Monitor search boxes on all platforms
    monitorSearchBoxes();
    
    // Re-monitor when DOM changes (for dynamic content)
    const observer = new MutationObserver(() => {
        monitorSearchBoxes();
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Start monitoring when ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMonitoring);
} else {
    initializeMonitoring();
}

// Also monitor after a delay for dynamic content
setTimeout(initializeMonitoring, 3000);

console.log('✅ Universal content monitor ready for', platform);