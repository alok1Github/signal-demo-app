# 🚀 Quick Start Guide

## Run the Complete Comparison (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Run the complete comparison
npm run run-comparison
```

This will:
- ✅ Install all dependencies
- ✅ Build both Angular apps
- ✅ Analyze bundle sizes
- ✅ Run performance tests
- ✅ Generate comparison reports
- ✅ Start the dashboard

## Quick Bundle Analysis Only (2 minutes)

```bash
# Just analyze bundle sizes without performance tests
npm run quick-start
```

## Manual Step-by-Step

### 1. Install Dependencies
```bash
npm install
cd angular-basic-app && npm install
cd ../zoneless-demo && npm install
```

### 2. Build Apps
```bash
cd angular-basic-app && npm run build
cd ../zoneless-demo && npm run build
```

### 3. Analyze Bundle Sizes
```bash
npm run analyze
```

### 4. View Results
```bash
npm run start-dashboard
```

Open http://localhost:8080 to see the comparison dashboard.

## 📊 Expected Results

You should see improvements like:

| Metric | Zone.js | Zoneless | Improvement |
|--------|---------|----------|-------------|
| Bundle Size | ~250KB | ~190KB | **24% smaller** |
| Load Time | ~1200ms | ~950ms | **21% faster** |
| Memory Usage | ~15MB | ~13MB | **13% less** |

## 🔧 Troubleshooting

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Conflicts
```bash
# Kill processes on ports 4200, 4201, 8080
npx kill-port 4200 4201 8080
```

### Performance Test Failures
```bash
# Ensure both apps are running
npm run serve-apps
# Then in another terminal:
npm run test-performance
```

## 📁 Generated Files

After running the comparison, you'll have:

- `bundle-analysis-report.json` - Detailed bundle analysis
- `performance-test-report.json` - Performance metrics
- `comparison-report.json` - Summary report
- `comparison-dashboard.html` - Visual dashboard

## 🎯 Key Benefits Demonstrated

1. **Smaller Bundle Size** - No Zone.js polyfills
2. **Faster Loading** - Reduced JavaScript payload
3. **Better Performance** - Optimized change detection
4. **Lower Memory Usage** - No Zone.js overhead
5. **Improved User Experience** - Faster interactions

---

**Ready to see the results? Run `npm run run-comparison` now!** 