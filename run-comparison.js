#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Angular Zone.js vs Zoneless Performance Comparison\n');

async function runCommand(command, cwd = process.cwd()) {
  return new Promise((resolve, reject) => {
    console.log(`📋 Running: ${command}`);
    const child = spawn(command, { 
      shell: true, 
      cwd, 
      stdio: 'inherit' 
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });
  });
}

async function checkDependencies() {
  console.log('🔍 Checking dependencies...');
  
  const requiredDirs = ['angular-basic-app', 'zoneless-demo'];
  for (const dir of requiredDirs) {
    if (!fs.existsSync(dir)) {
      throw new Error(`Required directory ${dir} not found`);
    }
  }
  
  console.log('✅ Dependencies check passed\n');
}

async function installDependencies() {
  console.log('📦 Installing dependencies...');
  
  try {
    // Install analysis tools dependencies
    await runCommand('npm install');
    
    // Install Angular app dependencies
    await runCommand('npm install', 'angular-basic-app');
    await runCommand('npm install', 'zoneless-demo');
    
    console.log('✅ Dependencies installed successfully\n');
  } catch (error) {
    console.log('⚠️  Some dependencies may not have installed correctly, continuing...\n');
  }
}

async function buildApps() {
  console.log('🏗️  Building applications...');
  
  try {
    // Build Zone.js app
    console.log('Building Zone.js app...');
    await runCommand('npm run build', 'angular-basic-app');
    
    // Build Zoneless app
    console.log('Building Zoneless app...');
    await runCommand('npm run build', 'zoneless-demo');
    
    console.log('✅ Applications built successfully\n');
  } catch (error) {
    console.log('⚠️  Build failed, but continuing with analysis...\n');
  }
}

async function runBundleAnalysis() {
  console.log('📊 Running bundle analysis...');
  
  try {
    await runCommand('node bundle-analysis.js');
    console.log('✅ Bundle analysis completed\n');
  } catch (error) {
    console.log('❌ Bundle analysis failed:', error.message);
  }
}

async function startApps() {
  console.log('🌐 Starting applications...');
  
  // Start both apps in the background
  const zoneApp = spawn('npm', ['start'], { 
    cwd: 'angular-basic-app', 
    stdio: 'pipe' 
  });
  
  const zonelessApp = spawn('npm', ['start', '--', '--port', '4201'], { 
    cwd: 'zoneless-demo', 
    stdio: 'pipe' 
  });
  
  // Wait for apps to start
  console.log('⏳ Waiting for applications to start...');
  await new Promise(resolve => setTimeout(resolve, 10000));
  
  return { zoneApp, zonelessApp };
}

async function runPerformanceTests() {
  console.log('⚡ Running performance tests...');
  
  try {
    await runCommand('node performance-test.js');
    console.log('✅ Performance tests completed\n');
  } catch (error) {
    console.log('❌ Performance tests failed:', error.message);
  }
}

async function startDashboard() {
  console.log('📈 Starting comparison dashboard...');
  
  try {
    await runCommand('npx http-server -p 8080 -o comparison-dashboard.html');
  } catch (error) {
    console.log('❌ Failed to start dashboard:', error.message);
  }
}

async function generateReport() {
  console.log('📄 Generating final report...');
  
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      bundleAnalysis: fs.existsSync('bundle-analysis-report.json'),
      performanceTests: fs.existsSync('performance-test-report.json'),
      dashboard: fs.existsSync('comparison-dashboard.html')
    },
    nextSteps: [
      '1. Open http://localhost:8080 to view the comparison dashboard',
      '2. Check bundle-analysis-report.json for detailed bundle analysis',
      '3. Check performance-test-report.json for detailed performance metrics',
      '4. Compare the results to understand the benefits of zoneless change detection'
    ]
  };
  
  fs.writeFileSync('comparison-report.json', JSON.stringify(report, null, 2));
  console.log('✅ Final report generated: comparison-report.json\n');
}

async function main() {
  try {
    await checkDependencies();
    await installDependencies();
    await buildApps();
    await runBundleAnalysis();
    
    // Start apps and run performance tests
    const apps = await startApps();
    
    try {
      await runPerformanceTests();
    } finally {
      // Clean up apps
      apps.zoneApp.kill();
      apps.zonelessApp.kill();
    }
    
    await generateReport();
    
    console.log('🎉 Comparison completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Open http://localhost:8080 to view the comparison dashboard');
    console.log('2. Check the generated JSON reports for detailed analysis');
    console.log('3. Share the results with your team');
    
  } catch (error) {
    console.error('❌ Comparison failed:', error.message);
    process.exit(1);
  }
}

// Handle command line arguments
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Usage: node run-comparison.js [options]

Options:
  --bundle-only     Run only bundle analysis
  --performance-only Run only performance tests
  --dashboard-only  Start only the dashboard
  --help, -h        Show this help message

Examples:
  node run-comparison.js                    # Run complete comparison
  node run-comparison.js --bundle-only      # Run only bundle analysis
  node run-comparison.js --dashboard-only   # Start dashboard only
`);
  process.exit(0);
}

if (args.includes('--bundle-only')) {
  checkDependencies()
    .then(() => buildApps())
    .then(() => runBundleAnalysis())
    .then(() => generateReport())
    .catch(console.error);
} else if (args.includes('--performance-only')) {
  startApps()
    .then(apps => {
      return runPerformanceTests().finally(() => {
        apps.zoneApp.kill();
        apps.zonelessApp.kill();
      });
    })
    .then(() => generateReport())
    .catch(console.error);
} else if (args.includes('--dashboard-only')) {
  startDashboard().catch(console.error);
} else {
  main();
} 