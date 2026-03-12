// Simple Working Popup Script
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎛️ Working popup loaded');
    
    const password = 'parent123';
    let violations = [];
    
    // Elements
    const loginScreen = document.getElementById('loginScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    const passwordInput = document.getElementById('passwordInput');
    const loginButton = document.getElementById('loginButton');
    const errorMessage = document.getElementById('errorMessage');
    const refreshButton = document.getElementById('refreshButton');
    const testButton = document.getElementById('testButton');
    const clearButton = document.getElementById('clearButton');
    const violationCount = document.getElementById('violationCount');
    const todayCount = document.getElementById('todayCount');
    const violationsList = document.getElementById('violationsList');
    
    // Login functionality
    function handleLogin() {
        const entered = passwordInput.value;
        console.log('🔐 Login attempt with password:', entered);
        
        if (entered === password) {
            console.log('✅ Password correct');
            showDashboard();
        } else {
            console.log('❌ Password incorrect');
            showError();
        }
    }
    
    function showError() {
        errorMessage.style.display = 'block';
        passwordInput.value = '';
        passwordInput.focus();
        
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
    
    function showDashboard() {
        loginScreen.style.display = 'none';
        dashboardScreen.style.display = 'block';
        loadViolations();
    }
    
    // Load violations
    function loadViolations() {
        console.log('📊 Loading violations...');
        
        chrome.runtime.sendMessage({type: 'GET_VIOLATIONS'}, (response) => {
            console.log('📨 Response received:', response);
            
            if (chrome.runtime.lastError) {
                console.error('❌ Runtime error:', chrome.runtime.lastError);
                return;
            }
            
            if (response && response.success) {
                violations = response.violations || [];
                console.log('📊 Loaded violations:', violations.length);
                updateUI();
            } else {
                console.error('❌ Failed to load violations');
            }
        });
    }
    
    // Update UI
    function updateUI() {
        console.log('🔄 Updating UI with', violations.length, 'violations');
        
        // Update counts
        violationCount.textContent = violations.length;
        
        // Calculate today's violations
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayViolations = violations.filter(v => 
            new Date(v.timestamp) >= today
        );
        todayCount.textContent = todayViolations.length;
        
        // Update violations list
        if (violations.length === 0) {
            violationsList.innerHTML = `
                <div class="empty-state">
                    No violations detected yet.<br>
                    <small>Monitoring: Google, Bing, DuckDuckGo, Yahoo, Yandex, Baidu, YouTube</small><br>
                    <small>Try searching for "sexy girls" to test detection.</small>
                </div>
            `;
        } else {
            const recentViolations = violations.slice(-10).reverse();
            
            violationsList.innerHTML = recentViolations.map(violation => {
                const category = violation.category || 'GENERAL';
                const severity = violation.severity || 'medium';
                const reason = violation.reason || 'Inappropriate content detected';
                
                return `
                    <div class="violation-item severity-${severity}">
                        <div class="violation-header">
                            <span class="violation-category">${category.replace('_', ' ')}</span>
                            <span class="violation-severity ${severity}">${severity.toUpperCase()}</span>
                        </div>
                        <div class="violation-content">${violation.content}</div>
                        <div class="violation-reason">${reason}</div>
                        <div class="violation-meta">
                            <span class="violation-type">${violation.type}</span>
                            <span class="violation-time">${formatTime(violation.timestamp)}</span>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }
    
    // Test detection
    function testDetection() {
        console.log('🧪 Testing detection...');
        
        chrome.runtime.sendMessage({type: 'TEST'}, (response) => {
            console.log('🧪 Test response:', response);
            
            if (response && response.success) {
                if (response.result && response.result.found) {
                    alert('✅ Detection is working!\n\nFound violation: ' + response.result.word);
                } else {
                    alert('❌ Detection test failed!\n\nNo violations detected in test.');
                }
            } else {
                alert('❌ Test failed!\n\nCould not communicate with background script.');
            }
        });
    }
    
    // Clear violations
    function clearViolations() {
        if (confirm('Clear all violations? This cannot be undone.')) {
            console.log('🗑️ Clearing violations...');
            
            chrome.runtime.sendMessage({type: 'CLEAR_VIOLATIONS'}, (response) => {
                if (response && response.success) {
                    violations = [];
                    updateUI();
                    console.log('✅ Violations cleared');
                }
            });
        }
    }
    
    // Format time
    function formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        return date.toLocaleDateString();
    }
    
    // Event listeners
    loginButton.addEventListener('click', handleLogin);
    refreshButton.addEventListener('click', loadViolations);
    testButton.addEventListener('click', testDetection);
    clearButton.addEventListener('click', clearViolations);
    
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });
    
    // Focus password input
    passwordInput.focus();
    
    console.log('✅ Working popup ready');
});