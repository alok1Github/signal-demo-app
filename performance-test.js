const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Performance test configuration
const TEST_CONFIG = {
  iterations: 5,
  timeout: 30000,
  viewport: { width: 1280, height: 720 }
};

// Performance metrics to collect
const METRICS = {
  firstContentfulPaint: 'FCP',
  largestContentfulPaint: 'LCP',
  firstInputDelay: 'FID',
  cumulativeLayoutShift: 'CLS',
  timeToInteractive: 'TTI',
  domContentLoaded: 'DCL',
  loadComplete: 'LC'
};

async function measurePerformance(url, appName) {
  console.log(`\n🔍 Testing ${appName} at ${url}`);
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const results = [];
  
  for (let i = 0; i < TEST_CONFIG.iterations; i++) {
    console.log(`  Run ${i + 1}/${TEST_CONFIG.iterations}...`);
    
    const page = await browser.newPage();
    
    // Set viewport
    await page.setViewport(TEST_CONFIG.viewport);
    
    // Enable performance monitoring
    await page.setCacheEnabled(false);
    
    // Collect performance metrics
    const performanceMetrics = await page.evaluateOnNewDocument(() => {
      window.performanceMetrics = {
        navigationStart: performance.timing.navigationStart,
        domContentLoaded: 0,
        loadComplete: 0,
        firstContentfulPaint: 0,
        largestContentfulPaint: 0,
        firstInputDelay: 0,
        cumulativeLayoutShift: 0
      };
      
      // Monitor DOM content loaded
      document.addEventListener('DOMContentLoaded', () => {
        window.performanceMetrics.domContentLoaded = performance.now();
      });
      
      // Monitor load complete
      window.addEventListener('load', () => {
        window.performanceMetrics.loadComplete = performance.now();
      });
      
      // Monitor First Contentful Paint
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          window.performanceMetrics.firstContentfulPaint = entries[0].startTime;
        }
      }).observe({ entryTypes: ['paint'] });
      
      // Monitor Largest Contentful Paint
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          const lastEntry = entries[entries.length - 1];
          window.performanceMetrics.largestContentfulPaint = lastEntry.startTime;
        }
      }).observe({ entryTypes: ['largest-contentful-paint'] });
      
      // Monitor First Input Delay
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          window.performanceMetrics.firstInputDelay = entries[0].processingStart - entries[0].startTime;
        }
      }).observe({ entryTypes: ['first-input'] });
      
      // Monitor Cumulative Layout Shift
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        let cls = 0;
        entries.forEach(entry => {
          if (!entry.hadRecentInput) {
            cls += entry.value;
          }
        });
        window.performanceMetrics.cumulativeLayoutShift = cls;
      }).observe({ entryTypes: ['layout-shift'] });
    });
    
    try {
      // Navigate to the page
      await page.goto(url, { 
        waitUntil: 'networkidle2',
        timeout: TEST_CONFIG.timeout 
      });
      
      // Wait for Angular to be ready
      await page.waitForFunction(() => {
        return document.querySelector('app-root') && 
               document.querySelector('app-root').children.length > 0;
      }, { timeout: 10000 });
      
      // Simulate some user interactions for more realistic metrics
      await page.waitForTimeout(2000);
      
      // Click some buttons to test change detection performance
      const buttons = await page.$$('button');
      if (buttons.length > 0) {
        for (let j = 0; j < Math.min(3, buttons.length); j++) {
          await buttons[j].click();
          await page.waitForTimeout(100);
        }
      }
      
      // Get performance metrics
      const metrics = await page.evaluate(() => {
        return window.performanceMetrics || {};
      });
      
      // Get additional performance data
      const performanceData = await page.evaluate(() => {
        const navigation = performance.getEntriesByType('navigation')[0];
        const resources = performance.getEntriesByType('resource');
        
        return {
          domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
          loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
          totalResources: resources.length,
          totalResourceSize: resources.reduce((sum, resource) => sum + (resource.transferSize || 0), 0),
          timeToInteractive: performance.timing.domInteractive - performance.timing.navigationStart
        };
      });
      
      results.push({
        ...metrics,
        ...performanceData,
        timestamp: Date.now()
      });
      
    } catch (error) {
      console.log(`    ❌ Run ${i + 1} failed: ${error.message}`);
    } finally {
      await page.close();
    }
  }
  
  await browser.close();
  
  // Calculate averages
  const averages = {};
  const metricsKeys = Object.keys(results[0] || {});
  
  metricsKeys.forEach(key => {
    if (typeof results[0][key] === 'number') {
      const values = results.map(r => r[key]).filter(v => v > 0);
      if (values.length > 0) {
        averages[key] = values.reduce((sum, val) => sum + val, 0) / values.length;
      }
    }
  });
  
  return {
    appName,
    url,
    iterations: TEST_CONFIG.iterations,
    results,
    averages,
    timestamp: Date.now()
  };
}

async function runPerformanceTests() {
  console.log('🚀 Starting Performance Tests...\n');
  
  const testResults = {};
  
  // Test URLs (you'll need to start the servers first)
  const testUrls = [
    { name: 'zone-app', url: 'http://localhost:4200' },
    { name: 'zoneless-app', url: 'http://localhost:4201' }
  ];
  
  for (const test of testUrls) {
    try {
      const result = await measurePerformance(test.url, test.name);
      testResults[test.name] = result;
    } catch (error) {
      console.log(`❌ Failed to test ${test.name}: ${error.message}`);
    }
  }
  
  // Generate performance report
  console.log('\n📊 Performance Test Results:\n');
  console.log('='.repeat(80));
  
  Object.keys(testResults).forEach(appName => {
    const result = testResults[appName];
    console.log(`\n🏗️  ${appName.toUpperCase()}:`);
    console.log(`   URL: ${result.url}`);
    console.log(`   Iterations: ${result.iterations}`);
    
    if (result.averages) {
      console.log('\n   📈 Average Metrics:');
      Object.keys(result.averages).forEach(metric => {
        const value = result.averages[metric];
        if (metric.includes('Time') || metric.includes('Delay') || metric.includes('Paint')) {
          console.log(`      ${metric}: ${value.toFixed(2)}ms`);
        } else if (metric.includes('Size')) {
          console.log(`      ${metric}: ${(value / 1024).toFixed(2)}KB`);
        } else {
          console.log(`      ${metric}: ${value.toFixed(2)}`);
        }
      });
    }
  });
  
  // Calculate performance improvements
  if (testResults['zone-app'] && testResults['zoneless-app']) {
    const zoneMetrics = testResults['zone-app'].averages;
    const zonelessMetrics = testResults['zoneless-app'].averages;
    
    console.log('\n' + '='.repeat(80));
    console.log('⚡ PERFORMANCE COMPARISON:');
    
    Object.keys(zoneMetrics).forEach(metric => {
      if (zonelessMetrics[metric]) {
        const zoneValue = zoneMetrics[metric];
        const zonelessValue = zonelessMetrics[metric];
        const improvement = ((zoneValue - zonelessValue) / zoneValue * 100).toFixed(2);
        
        console.log(`   ${metric}:`);
        console.log(`     Zone.js: ${zoneValue.toFixed(2)}ms`);
        console.log(`     Zoneless: ${zonelessValue.toFixed(2)}ms`);
        console.log(`     Improvement: ${improvement}%`);
      }
    });
  }
  
  // Save results to JSON file
  const reportPath = path.join(__dirname, 'performance-test-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(testResults, null, 2));
  console.log(`\n📄 Detailed report saved to: ${reportPath}`);
  
  return testResults;
}

// Run the tests
if (require.main === module) {
  runPerformanceTests().catch(console.error);
}

module.exports = { runPerformanceTests, measurePerformance }; 