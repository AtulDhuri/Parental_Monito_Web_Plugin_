// Content Script - Minimal Detection to Avoid Duplicates
console.log('🌐 Universal content monitor loaded on:', window.location.hostname);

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

// YouTube video content detection ONLY (not searches)
function checkYouTubeContent() {
    if (platform !== 'youtube') return;
    
    const title = document.title;
    const url = window.location.href;
    
    // Only detect actual video pages, not search results
    if (title && title !== 'YouTube' && !url.includes('/results?') && url.includes('/watch?')) {
        console.log('🎥 YouTube video:', title);
        
        chrome.runtime.sendMessage({
            type: 'YOUTUBE_CONTENT',
            data: {
                title: title,
                url: url
            }
        });
    }
}

// Initialize YouTube monitoring only
function initializeMonitoring() {
    if (platform === 'youtube') {
        console.log('👀 Monitoring YouTube videos only');
        
        // Check current video
        checkYouTubeContent();
        
        // Monitor for video changes (navigation within YouTube)
        let lastTitle = document.title;
        let lastUrl = window.location.href;
        
        setInterval(() => {
            if (document.title !== lastTitle || window.location.href !== lastUrl) {
                lastTitle = document.title;
                lastUrl = window.location.href;
                checkYouTubeContent();
            }
        }, 3000);
    }
    
    // NO search box monitoring - all search detection handled by background script
    console.log('🚫 Search detection disabled in content script to prevent duplicates');
}

// Start monitoring when ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMonitoring);
} else {
    initializeMonitoring();
}

console.log('✅ Content monitor ready for', platform, '(YouTube videos only)');