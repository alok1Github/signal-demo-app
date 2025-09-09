#!/usr/bin/env node

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Angular Apps for Performance Comparison...\n');

// Check if both apps exist
const zoneAppPath = path.join(__dirname, 'angular-basic-app');
const zonelessAppPath = path.join(__dirname, 'zoneless-demo');

if (!fs.existsSync(zoneAppPath)) {
  console.error('❌ angular-basic-app directory not found');
  process.exit(1);
}

if (!fs.existsSync(zonelessAppPath)) {
  console.error('❌ zoneless-demo directory not found');
  process.exit(1);
}

console.log('📋 Starting Zone.js App (Default & OnPush CD)...');
const zoneApp = spawn('npm', ['start'], { 
  cwd: zoneAppPath, 
  stdio: 'pipe',
  shell: true
});

zoneApp.stdout.on('data', (data) => {
  console.log(`[Zone App] ${data.toString().trim()}`);
});

zoneApp.stderr.on('data', (data) => {
  console.log(`[Zone App Error] ${data.toString().trim()}`);
});

console.log('📋 Starting Zoneless App...');
const zonelessApp = spawn('npm', ['start', '--', '--port', '4201'], { 
  cwd: zonelessAppPath, 
  stdio: 'pipe',
  shell: true
});

zonelessApp.stdout.on('data', (data) => {
  console.log(`[Zoneless App] ${data.toString().trim()}`);
});

zonelessApp.stderr.on('data', (data) => {
  console.log(`[Zoneless App Error] ${data.toString().trim()}`);
});

// Wait for apps to start
setTimeout(() => {
  console.log('\n🎉 Apps are starting!');
  console.log('\n📊 Performance Comparison URLs:');
  console.log('   Default CD:     http://localhost:4200/default');
  console.log('   OnPush CD:      http://localhost:4200/onpush');
  console.log('   Zoneless CD:    http://localhost:4201/zoneless');
  console.log('\n💡 Instructions:');
  console.log('   1. Open each URL in separate browser tabs');
  console.log('   2. Click the 📊 floating button on each page');
  console.log('   3. Use "Start Measurement" to measure performance');
  console.log('   4. Use "Run Performance Test" to test interactions');
  console.log('   5. Use "Compare All Strategies" to see the comparison');
  console.log('\n🔍 Expected Performance Benefits:');
  console.log('   • Zoneless: ~20-30% smaller bundle size');
  console.log('   • Zoneless: ~15-25% faster load times');
  console.log('   • Zoneless: ~10-15% less memory usage');
  console.log('   • OnPush: ~10-20% better than Default CD');
  console.log('\n⏹️  Press Ctrl+C to stop both apps');
}, 5000);

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Stopping apps...');
  zoneApp.kill();
  zonelessApp.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Stopping apps...');
  zoneApp.kill();
  zonelessApp.kill();
  process.exit(0);
}); 