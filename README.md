# Angular Zone.js vs Zoneless Performance Comparison

This project demonstrates the bundle size and performance improvements when using Angular's zoneless change detection compared to traditional Zone.js-based change detection.

## 🏗️ Project Structure

```
Signal_Demo/
├── angular-basic-app/          # Zone.js Angular app
├── zoneless-demo/             # Zoneless Angular app
├── bundle-analysis.js         # Bundle size analysis script
├── performance-test.js        # Performance testing script
├── comparison-dashboard.html  # Visual comparison dashboard
└── package.json              # Analysis tools dependencies
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install analysis tools dependencies
npm install

# Install dependencies for both Angular apps
cd angular-basic-app && npm install
cd ../zoneless-demo && npm install
```

### 2. Build Both Apps

```bash
# Build Zone.js app
cd angular-basic-app
npm run build

# Build Zoneless app
cd ../zoneless-demo
npm run build
```

### 3. Run Bundle Analysis

```bash
# Analyze bundle sizes
npm run analyze
```

This will:
- Build both applications
- Analyze bundle sizes and contents
- Generate a detailed comparison report
- Save results to `bundle-analysis-report.json`

### 4. Run Performance Tests

```bash
# Start both apps (in separate terminals)
npm run serve-apps

# In another terminal, run performance tests
npm run test-performance
```

This will:
- Launch both applications
- Run automated performance tests using Puppeteer
- Measure key performance metrics (FCP, LCP, FID, etc.)
- Generate performance comparison report
- Save results to `performance-test-report.json`

### 5. View Comparison Dashboard

```bash
# Start the dashboard
npm run start-dashboard
```

Open your browser to `http://localhost:8080` to view the interactive comparison dashboard.

## 📊 What You'll See

### Bundle Size Improvements

The zoneless app typically shows:
- **~20-30% smaller bundle size** (no Zone.js polyfills)
- **Reduced polyfill overhead** (Zone.js is ~40-50KB gzipped)
- **Faster initial load times**

### Performance Improvements

The zoneless app typically shows:
- **Faster First Contentful Paint (FCP)** - 15-25% improvement
- **Faster Largest Contentful Paint (LCP)** - 10-20% improvement
- **Lower First Input Delay (FID)** - 20-40% improvement
- **Reduced memory usage** - 10-15% less memory consumption

## 🔧 Configuration

### Bundle Analysis Configuration

Edit `bundle-analysis.js` to customize:
- Build commands for each app
- Bundle size thresholds
- File categorization rules

### Performance Test Configuration

Edit `performance-test.js` to customize:
- Number of test iterations
- Performance metrics to collect
- Test URLs and timeouts

## 📈 Key Metrics Explained

### Bundle Size Metrics
- **Total Bundle Size**: Complete application bundle
- **Main Bundle**: Application code
- **Polyfills**: Zone.js and other polyfills
- **Vendor**: Third-party dependencies

### Performance Metrics
- **First Contentful Paint (FCP)**: Time to first visual content
- **Largest Contentful Paint (LCP)**: Time to largest content element
- **First Input Delay (FID)**: Time to respond to first user interaction
- **Cumulative Layout Shift (CLS)**: Visual stability metric
- **Time to Interactive (TTI)**: Time until app is fully interactive

## 🎯 Expected Results

Based on typical Angular applications, you should see:

| Metric | Zone.js App | Zoneless App | Improvement |
|--------|-------------|--------------|-------------|
| Bundle Size | ~250KB | ~190KB | ~24% smaller |
| FCP | ~1200ms | ~950ms | ~21% faster |
| LCP | ~2100ms | ~1650ms | ~21% faster |
| FID | ~150ms | ~85ms | ~43% faster |
| Memory Usage | ~15MB | ~13MB | ~13% less |

## 🔍 Detailed Analysis

### Bundle Analysis Report

The bundle analysis generates a detailed JSON report with:
- File-by-file size breakdown
- Categorized bundle components
- Compression ratios
- Dependency analysis

### Performance Test Report

The performance test generates a detailed JSON report with:
- Multiple test iterations
- Statistical analysis
- Performance regression detection
- Browser-specific metrics

## 🛠️ Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   # Ensure all dependencies are installed
   npm install
   cd angular-basic-app && npm install
   cd ../zoneless-demo && npm install
   ```

2. **Performance Test Failures**
   ```bash
   # Ensure both apps are running
   npm run serve-apps
   
   # Check ports are available
   # Zone.js app: http://localhost:4200
   # Zoneless app: http://localhost:4201
   ```

3. **Puppeteer Issues**
   ```bash
   # Install system dependencies (Linux)
   sudo apt-get install -y gconf-service libasound2 libatk1.0-0 libc6 libcairo2 libcups2 libdbus-1-3 libexpat1 libfontconfig1 libgcc1 libgconf-2-4 libgdk-pixbuf2.0-0 libglib2.0-0 libgtk-3-0 libnspr4 libpango-1.0-0 libpangocairo-1.0-0 libstdc++6 libx11-6 libx11-xcb1 libxcb1 libxcomposite1 libxcursor1 libxdamage1 libxext6 libxfixes3 libxi6 libxrandr2 libxrender1 libxss1 libxtst6 ca-certificates fonts-liberation libappindicator1 libnss3 lsb-release xdg-utils wget
   ```

## 📝 Customization

### Adding Custom Metrics

To add custom performance metrics:

1. Edit `performance-test.js`
2. Add new metric collection in the `page.evaluateOnNewDocument` function
3. Update the dashboard to display the new metrics

### Comparing Different Configurations

To compare different build configurations:

1. Add new build configurations in `angular.json`
2. Update the analysis scripts to include new configurations
3. Modify the dashboard to show multiple comparison points

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Resources

- [Angular Zoneless Change Detection](https://angular.io/guide/zoneless)
- [Zone.js Documentation](https://zone.js.org/)
- [Web Performance Metrics](https://web.dev/vitals/)
- [Bundle Analysis Tools](https://webpack.js.org/guides/bundle-analysis/)

---

**Note**: Results may vary depending on your specific application complexity, dependencies, and build configuration. This tool provides a baseline comparison to help you understand the potential benefits of migrating to zoneless change detection. 