# Zone.js Change Detection Demo

This application demonstrates traditional Angular change detection strategies using Zone.js.

## 🎯 **Change Detection Strategies**

### **Default Change Detection**
- Uses Angular's default change detection with Zone.js
- Components: `DefaultChangeDetectionComponent`
- Features: Automatic change detection, event handling, async operations

### **OnPush Change Detection**
- Uses OnPush strategy with Zone.js
- Components: `OnPushChangeDetectionComponent`
- Features: Manual detection triggers, optimized performance

## 🚀 **Running the Application**

```bash
npm start
# or
ng serve --configuration development
```

Navigate to:
- `/default` for Default Change Detection
- `/onpush` for OnPush Change Detection

## 📁 **Project Structure**

```
src/app/features/
├── default-cd/          # Default Change Detection (Zone.js)
│   ├── default-change-detection.component.ts
│   ├── child-one.component.ts
│   └── child-two.component.ts
└── onpush-cd/           # OnPush Change Detection (Zone.js)
    ├── onpush-change-detection.component.ts
    ├── child-one.component.ts
    └── child-two.component.ts
```

## 🔧 **Configuration**

- Uses `provideZoneChangeDetection()` for traditional Angular behavior
- Includes Zone.js polyfill for automatic change detection
- HTTP client with fetch API support

## 🎨 **Features**

Each component tree includes:
- **HTTP Data Fetching** with shared DataService
- **Event-Driven Updates** (counter increment)
- **Automatic Updates** (timer)
- **Child Components** with data tables
- **Professional UI** with responsive design

## 🔄 **Key Differences**

| Strategy | Change Detection | Performance | Use Case |
|----------|-----------------|-------------|----------|
| **Default** | Automatic | Standard | General applications |
| **OnPush** | Manual triggers | Optimized | Performance-critical apps |

## 🎯 **Learning Objectives**

1. **Compare Change Detection Strategies**: See how different strategies affect the same functionality
2. **Understand Zone.js**: Learn how Zone.js enables automatic change detection
3. **Master OnPush**: Understand manual change detection triggers
4. **Performance Optimization**: Compare performance characteristics

## 🎉 **Result**

This demo shows how traditional Angular applications work with Zone.js, providing automatic change detection and familiar development patterns!
