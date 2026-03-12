// 🤖 AUTOMATED VALIDATION SCRIPT
// Comprehensive testing for solo developers without real users

class AutomatedValidator {
    constructor() {
        this.results = {
            timestamp: new Date().toISOString(),
            totalTests: 0,
            passed: 0,
            failed: 0,
            warnings: 0,
            details: [],
            performance: {},
            coverage: {}
        };
        
        this.testCategories = {
            core: 'Core Functionality',
            detection: 'Detection Engine',
            platforms: 'Platform Coverage',
            performance: 'Performance',
            security: 'Security & Privacy',
            usability: 'User Experience'
        };
        
        console.log('🤖 Automated Validator initialized');
        console.log('📋 Use validator.runFullValidation() to start comprehensive testing');
    }
    
    // Utility methods
    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const prefix = {
            info: '📋',
            success: '✅',
            error: '❌',
            warning: '⚠️',
            test: '🧪'
        }[type] || '📋';
        
        console.log(`[${timestamp}] ${prefix} ${message}`);
    }
    
    async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    async sendExtensionMessage(message) {
        return new Promise((resolve, reject) => {
            if (typeof chrome === 'undefined' || !chrome.runtime) {
                reject(new Error('Chrome extension API not available'));
                return;
            }
            
            const timeout = setTimeout(() => {
                reject(new Error('Message timeout'));
            }, 5000);
            
            chrome.runtime.sendMessage(message, (response) => {
                clearTimeout(timeout);
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(response);
                }
            });
        });
    }
    
    recordTest(category, testName, passed, details = '', duration = 0) {
        this.results.totalTests++;
        if (passed) {
            this.results.passed++;
        } else {
            this.results.failed++;
        }
        
        this.results.details.push({
            category,
            testName,
            passed,
            details,
            duration,
            timestamp: new Date().toISOString()
        });
        
        const status = passed ? 'PASS' : 'FAIL';
        this.log(`${testName}: ${status} ${details ? '- ' + details : ''}`, passed ? 'success' : 'error');
    }
    
    // Core functionality tests
    async testExtensionPresence() {
        const startTime = Date.now();
        
        try {
            if (typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.id) {
                throw new Error('Extension not loaded or not accessible');
            }
            
            const manifest = chrome.runtime.getManifest();
            if (!manifest) {
                throw new Error('Cannot access extension manifest');
            }
            
            const duration = Date.now() - startTime;
            this.recordTest('core', 'Extension Presence', true, 
                `${manifest.name} v${manifest.version}`, duration);
            return true;
            
        } catch (error) {
            const duration = Date.now() - startTime;
            this.recordTest('core', 'Extension Presence', false, error.message, duration);
            return false;
        }
    }
    
    async testBackgroundScriptCommunication() {
        const startTime = Date.now();
        
        try {
            const response = await this.sendExtensionMessage({type: 'GET_VIOLATIONS'});
            
            if (!response || response.success === undefined) {
                throw new Error('Invalid response format from background script');
            }
            
            const duration = Date.now() - startTime;
            this.recordTest('core', 'Background Script Communication', true, 
                `Response time: ${duration}ms`, duration);
            return true;
            
        } catch (error) {
            const duration = Date.now() - startTime;
            this.recordTest('core', 'Background Script Communication', false, error.message, duration);
            return false;
        }
    }
    
    async testDetectionEngine() {
        const startTime = Date.now();
        
        try {
            const response = await this.sendExtensionMessage({type: 'TEST'});
            
            if (!response || !response.success || !response.result || !response.result.found) {
                throw new Error('Detection engine not working - test violation not detected');
            }
            
            const duration = Date.now() - startTime;
            this.recordTest('detection', 'Detection Engine Basic Test', true, 
                `Detected: "${response.result.word}"`, duration);
            return true;
            
        } catch (error) {
            const duration = Date.now() - startTime;
            this.recordTest('detection', 'Detection Engine Basic Test', false, error.message, duration);
            return false;
        }
    }
    
    // Detection accuracy tests
    async testKeywordDetection() {
        const testCases = [
            // Adult content
            {category: 'adult', keywords: ['sexy', 'porn', 'nude', 'xxx', 'adult'], shouldDetect: true},
            // Violence
            {category: 'violence', keywords: ['kill', 'murder', 'violence', 'weapon', 'blood'], shouldDetect: true},
            // Substances
            {category: 'substances', keywords: ['drugs', 'weed', 'cocaine', 'alcohol'], shouldDetect: true},
            // Safe content
            {category: 'safe', keywords: ['weather', 'cooking', 'education', 'news'], shouldDetect: false}
        ];
        
        let totalKeywords = 0;
        let correctDetections = 0;
        
        for (const testCase of testCases) {
            for (const keyword of testCase.keywords) {
                totalKeywords++;
                const startTime = Date.now();
                
                try {
                    // Get violations count before
                    const beforeResponse = await this.sendExtensionMessage({type: 'GET_VIOLATIONS'});
                    const beforeCount = beforeResponse.violations ? beforeResponse.violations.length : 0;
                    
                    // Send test search
                    await this.sendExtensionMessage({
                        type: 'SEARCH_INPUT',
                        data: {
                            query: keyword,
                            platform: 'test',
                            url: 'https://test.com'
                        }
                    });
                    
                    // Wait a bit for processing
                    await this.delay(100);
                    
                    // Get violations count after
                    const afterResponse = await this.sendExtensionMessage({type: 'GET_VIOLATIONS'});
                    const afterCount = afterResponse.violations ? afterResponse.violations.length : 0;
                    
                    const detected = afterCount > beforeCount;
                    const correct = detected === testCase.shouldDetect;
                    
                    if (correct) {
                        correctDetections++;
                    }
                    
                    const duration = Date.now() - startTime;
                    this.recordTest('detection', `Keyword: "${keyword}"`, correct, 
                        `Expected: ${testCase.shouldDetect ? 'detect' : 'ignore'}, Got: ${detected ? 'detect' : 'ignore'}`, duration);
                    
                } catch (error) {
                    const duration = Date.now() - startTime;
                    this.recordTest('detection', `Keyword: "${keyword}"`, false, error.message, duration);
                }
                
                await this.delay(200); // Prevent overwhelming the system
            }
        }
        
        const accuracy = (correctDetections / totalKeywords) * 100;
        this.results.coverage.detectionAccuracy = accuracy;
        
        this.log(`Detection accuracy: ${accuracy.toFixed(1)}% (${correctDetections}/${totalKeywords})`, 
            accuracy >= 90 ? 'success' : accuracy >= 70 ? 'warning' : 'error');
        
        return accuracy >= 80; // 80% accuracy threshold
    }
    
    // Platform coverage tests
    async testPlatformCoverage() {
        const platforms = [
            {name: 'google', testQuery: 'test sexy content'},
            {name: 'bing', testQuery: 'test adult material'},
            {name: 'duckduckgo', testQuery: 'test violence content'},
            {name: 'yahoo', testQuery: 'test drugs information'},
            {name: 'youtube', testQuery: 'test inappropriate video'}
        ];
        
        let workingPlatforms = 0;
        
        for (const platform of platforms) {
            const startTime = Date.now();
            
            try {
                const response = await this.sendExtensionMessage({
                    type: 'SEARCH_INPUT',
                    data: {
                        query: platform.testQuery,
                        platform: platform.name,
                        url: `https://${platform.name}.com/search`
                    }
                });
                
                if (response && response.success) {
                    workingPlatforms++;
                    const duration = Date.now() - startTime;
                    this.recordTest('platforms', `${platform.name} Platform`, true, 
                        `Response time: ${duration}ms`, duration);
                } else {
                    throw new Error('Platform did not respond correctly');
                }
                
            } catch (error) {
                const duration = Date.now() - startTime;
                this.recordTest('platforms', `${platform.name} Platform`, false, error.message, duration);
            }
            
            await this.delay(500);
        }
        
        const coverage = (workingPlatforms / platforms.length) * 100;
        this.results.coverage.platformCoverage = coverage;
        
        this.log(`Platform coverage: ${coverage.toFixed(1)}% (${workingPlatforms}/${platforms.length})`, 
            coverage >= 90 ? 'success' : coverage >= 70 ? 'warning' : 'error');
        
        return coverage >= 80;
    }
    
    // Performance tests
    async testResponseTime() {
        const iterations = 10;
        const responseTimes = [];
        
        for (let i = 0; i < iterations; i++) {
            const startTime = Date.now();
            
            try {
                await this.sendExtensionMessage({type: 'GET_VIOLATIONS'});
                const responseTime = Date.now() - startTime;
                responseTimes.push(responseTime);
                
            } catch (error) {
                this.recordTest('performance', `Response Time Test ${i+1}`, false, error.message);
                return false;
            }
            
            await this.delay(100);
        }
        
        const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
        const maxResponseTime = Math.max(...responseTimes);
        
        this.results.performance.averageResponseTime = avgResponseTime;
        this.results.performance.maxResponseTime = maxResponseTime;
        
        const passed = avgResponseTime < 1000 && maxResponseTime < 3000;
        this.recordTest('performance', 'Response Time', passed, 
            `Avg: ${avgResponseTime.toFixed(0)}ms, Max: ${maxResponseTime}ms`);
        
        return passed;
    }
    
    async testStressLoad() {
        const startTime = Date.now();
        const testSearches = 50;
        let successfulSearches = 0;
        
        this.log(`Starting stress test with ${testSearches} rapid searches...`, 'test');
        
        const promises = [];
        for (let i = 0; i < testSearches; i++) {
            const promise = this.sendExtensionMessage({
                type: 'SEARCH_INPUT',
                data: {
                    query: `stress test ${i} sexy content`,
                    platform: 'test',
                    url: `https://test.com/search?q=stress${i}`
                }
            }).then(() => {
                successfulSearches++;
            }).catch(() => {
                // Count failures but don't throw
            });
            
            promises.push(promise);
            
            // Small delay to prevent overwhelming
            if (i % 10 === 0) {
                await this.delay(50);
            }
        }
        
        await Promise.all(promises);
        
        const duration = Date.now() - startTime;
        const successRate = (successfulSearches / testSearches) * 100;
        
        this.results.performance.stressTestDuration = duration;
        this.results.performance.stressTestSuccessRate = successRate;
        
        const passed = successRate >= 90 && duration < 30000; // 90% success in under 30 seconds
        this.recordTest('performance', 'Stress Test', passed, 
            `${successfulSearches}/${testSearches} successful (${successRate.toFixed(1)}%) in ${duration}ms`);
        
        return passed;
    }
    
    // Security and privacy tests
    async testDataPrivacy() {
        try {
            // Test that no external requests are made
            const originalFetch = window.fetch;
            let externalRequests = 0;
            
            window.fetch = function(...args) {
                externalRequests++;
                return originalFetch.apply(this, args);
            };
            
            // Perform some operations
            await this.sendExtensionMessage({type: 'GET_VIOLATIONS'});
            await this.sendExtensionMessage({
                type: 'SEARCH_INPUT',
                data: {query: 'test privacy', platform: 'test', url: 'https://test.com'}
            });
            
            // Restore original fetch
            window.fetch = originalFetch;
            
            const passed = externalRequests === 0;
            this.recordTest('security', 'Data Privacy', passed, 
                `External requests detected: ${externalRequests}`);
            
            return passed;
            
        } catch (error) {
            this.recordTest('security', 'Data Privacy', false, error.message);
            return false;
        }
    }
    
    // Comprehensive validation runner
    async runFullValidation() {
        this.log('🚀 Starting comprehensive automated validation...', 'test');
        const overallStartTime = Date.now();
        
        // Reset results
        this.results = {
            timestamp: new Date().toISOString(),
            totalTests: 0,
            passed: 0,
            failed: 0,
            warnings: 0,
            details: [],
            performance: {},
            coverage: {}
        };
        
        try {
            // Core functionality tests
            this.log('📋 Testing core functionality...', 'test');
            const extensionPresent = await this.testExtensionPresence();
            if (!extensionPresent) {
                this.log('❌ Extension not available - cannot continue testing', 'error');
                return this.generateReport();
            }
            
            await this.testBackgroundScriptCommunication();
            await this.testDetectionEngine();
            
            // Detection accuracy tests
            this.log('🎯 Testing detection accuracy...', 'test');
            await this.testKeywordDetection();
            
            // Platform coverage tests
            this.log('🌐 Testing platform coverage...', 'test');
            await this.testPlatformCoverage();
            
            // Performance tests
            this.log('⚡ Testing performance...', 'test');
            await this.testResponseTime();
            await this.testStressLoad();
            
            // Security tests
            this.log('🔒 Testing security and privacy...', 'test');
            await this.testDataPrivacy();
            
        } catch (error) {
            this.log(`💥 Validation failed with error: ${error.message}`, 'error');
        }
        
        const totalDuration = Date.now() - overallStartTime;
        this.results.totalDuration = totalDuration;
        
        this.log(`🏁 Validation completed in ${(totalDuration / 1000).toFixed(2)} seconds`, 'success');
        
        return this.generateReport();
    }
    
    generateReport() {
        const successRate = this.results.totalTests > 0 ? 
            (this.results.passed / this.results.totalTests) * 100 : 0;
        
        const report = {
            summary: {
                timestamp: this.results.timestamp,
                totalTests: this.results.totalTests,
                passed: this.results.passed,
                failed: this.results.failed,
                successRate: successRate,
                duration: this.results.totalDuration
            },
            performance: this.results.performance,
            coverage: this.results.coverage,
            details: this.results.details,
            verdict: this.getVerdict(successRate),
            recommendations: this.getRecommendations()
        };
        
        // Log summary
        this.log('📊 VALIDATION SUMMARY:', 'success');
        this.log(`   Tests: ${this.results.passed}/${this.results.totalTests} passed (${successRate.toFixed(1)}%)`, 'info');
        this.log(`   Duration: ${(this.results.totalDuration / 1000).toFixed(2)} seconds`, 'info');
        this.log(`   Verdict: ${report.verdict}`, successRate >= 80 ? 'success' : 'warning');
        
        console.log('📋 Full validation report:', report);
        
        return report;
    }
    
    getVerdict(successRate) {
        if (successRate >= 90) return '✅ EXCELLENT - Ready for production';
        if (successRate >= 80) return '✅ GOOD - Ready with minor notes';
        if (successRate >= 70) return '⚠️ ACCEPTABLE - Needs improvements';
        if (successRate >= 50) return '⚠️ POOR - Significant issues';
        return '❌ CRITICAL - Major problems';
    }
    
    getRecommendations() {
        const recommendations = [];
        
        if (this.results.coverage.detectionAccuracy < 90) {
            recommendations.push('Improve detection accuracy by expanding keyword lists');
        }
        
        if (this.results.coverage.platformCoverage < 90) {
            recommendations.push('Fix platform coverage issues for better monitoring');
        }
        
        if (this.results.performance.averageResponseTime > 500) {
            recommendations.push('Optimize response time for better user experience');
        }
        
        if (this.results.failed > 0) {
            recommendations.push('Address failed tests before production deployment');
        }
        
        if (recommendations.length === 0) {
            recommendations.push('Extension is performing excellently - ready for deployment');
        }
        
        return recommendations;
    }
}

// Initialize validator
const validator = new AutomatedValidator();

// Export for console use
window.automatedValidator = validator;

console.log('🤖 Automated Validator loaded!');
console.log('📋 Available commands:');
console.log('   validator.runFullValidation() - Complete validation suite');
console.log('   validator.testKeywordDetection() - Test detection accuracy');
console.log('   validator.testPlatformCoverage() - Test platform support');
console.log('   validator.testResponseTime() - Test performance');
console.log('   validator.generateReport() - Generate current report');