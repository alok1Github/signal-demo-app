const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration
const APPS = {
  'zone-app': {
    path: './angular-basic-app',
    buildCommand: 'npm run build',
    zonelessBuildCommand: 'npm run build:zoneless'
  },
  'zoneless-app': {
    path: './zoneless-demo',
    buildCommand: 'npm run build'
  }
};

// Helper function to get bundle size
function getBundleSize(buildPath) {
  try {
    const stats = fs.statSync(buildPath);
    return stats.size;
  } catch (error) {
    return 0;
  }
}

// Helper function to format bytes
function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Helper function to analyze bundle contents
function analyzeBundle(buildDir) {
  const analysis = {
    totalSize: 0,
    files: [],
    mainBundle: 0,
    polyfills: 0,
    vendor: 0
  };

  if (!fs.existsSync(buildDir)) {
    return analysis;
  }

  function scanDirectory(dir, prefix = '') {
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        scanDirectory(fullPath, prefix + item + '/');
      } else if (item.endsWith('.js') || item.endsWith('.css')) {
        const size = stat.size;
        analysis.totalSize += size;
        analysis.files.push({
          name: prefix + item,
          size: size,
          formattedSize: formatBytes(size)
        });

        // Categorize files
        if (item.includes('main') || item.includes('index')) {
          analysis.mainBundle += size;
        } else if (item.includes('polyfills') || item.includes('zone')) {
          analysis.polyfills += size;
        } else {
          analysis.vendor += size;
        }
      }
    }
  }

  scanDirectory(buildDir);
  return analysis;
}

// Main analysis function
async function analyzeBundles() {
  console.log('🚀 Starting Bundle Analysis...\n');

  const results = {};

  // Build and analyze zone.js app
  console.log('📦 Building Zone.js App...');
  try {
    execSync(APPS['zone-app'].buildCommand, { 
      cwd: APPS['zone-app'].path, 
      stdio: 'pipe' 
    });
    const zoneBuildPath = path.join(APPS['zone-app'].path, 'dist');
    results['zone-app'] = analyzeBundle(zoneBuildPath);
    console.log('✅ Zone.js app built successfully');
  } catch (error) {
    console.log('❌ Failed to build zone.js app:', error.message);
  }

  // Build and analyze zoneless app
  console.log('\n📦 Building Zoneless App...');
  try {
    execSync(APPS['zoneless-app'].buildCommand, { 
      cwd: APPS['zoneless-app'].path, 
      stdio: 'pipe' 
    });
    const zonelessBuildPath = path.join(APPS['zoneless-app'].path, 'dist');
    results['zoneless-app'] = analyzeBundle(zonelessBuildPath);
    console.log('✅ Zoneless app built successfully');
  } catch (error) {
    console.log('❌ Failed to build zoneless app:', error.message);
  }

  // Build zoneless configuration of zone app
  console.log('\n📦 Building Zone.js App (Zoneless Config)...');
  try {
    execSync(APPS['zone-app'].zonelessBuildCommand, { 
      cwd: APPS['zone-app'].path, 
      stdio: 'pipe' 
    });
    const zoneZonelessBuildPath = path.join(APPS['zone-app'].path, 'dist');
    results['zone-app-zoneless'] = analyzeBundle(zoneZonelessBuildPath);
    console.log('✅ Zone.js app (zoneless config) built successfully');
  } catch (error) {
    console.log('❌ Failed to build zone.js app (zoneless config):', error.message);
  }

  // Generate comparison report
  console.log('\n📊 Bundle Analysis Results:\n');
  console.log('='.repeat(80));

  Object.keys(results).forEach(appName => {
    const result = results[appName];
    console.log(`\n🏗️  ${appName.toUpperCase()}:`);
    console.log(`   Total Bundle Size: ${formatBytes(result.totalSize)}`);
    console.log(`   Main Bundle: ${formatBytes(result.mainBundle)}`);
    console.log(`   Polyfills: ${formatBytes(result.polyfills)}`);
    console.log(`   Vendor: ${formatBytes(result.vendor)}`);
    
    if (result.files.length > 0) {
      console.log('\n   📁 Bundle Contents:');
      result.files
        .sort((a, b) => b.size - a.size)
        .slice(0, 10)
        .forEach(file => {
          console.log(`      ${file.name}: ${file.formattedSize}`);
        });
    }
  });

  // Calculate savings
  if (results['zone-app'] && results['zoneless-app']) {
    const zoneSize = results['zone-app'].totalSize;
    const zonelessSize = results['zoneless-app'].totalSize;
    const savings = zoneSize - zonelessSize;
    const savingsPercent = ((savings / zoneSize) * 100).toFixed(2);

    console.log('\n' + '='.repeat(80));
    console.log('💰 BUNDLE SIZE COMPARISON:');
    console.log(`   Zone.js App: ${formatBytes(zoneSize)}`);
    console.log(`   Zoneless App: ${formatBytes(zonelessSize)}`);
    console.log(`   Savings: ${formatBytes(savings)} (${savingsPercent}%)`);
  }

  // Save results to JSON file
  const reportPath = path.join(__dirname, 'bundle-analysis-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`\n📄 Detailed report saved to: ${reportPath}`);

  return results;
}

// Run the analysis
if (require.main === module) {
  analyzeBundles().catch(console.error);
}

module.exports = { analyzeBundles, formatBytes }; 