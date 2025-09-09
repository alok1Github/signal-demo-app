# Zoneless Change Detection Demo

This is a **true zoneless Angular application** demonstrating modern Angular change detection without Zone.js.

## 🚀 **Features**

- ✅ **True Zoneless**: No Zone.js dependency
- ✅ **Signal-Based**: Uses Angular signals for reactive state
- ✅ **Manual Change Detection**: Demonstrates manual change detection triggers
- ✅ **HTTP Integration**: Shows HTTP calls in zoneless mode
- ✅ **Child Components**: Parent-child component relationships
- ✅ **Professional UI**: Modern, responsive design

## 🎯 **Change Detection Strategy**

This application uses `provideZonelessChangeDetection()` which means:

- **No automatic change detection**
- **Manual triggers required** for updates
- **Signals and observables** handle reactivity
- **Smaller bundle size** (no Zone.js)
- **Better performance** for certain use cases

## 🚀 **Running the Application**

```bash
cd zoneless-demo
npm start
```

Navigate to `http://localhost:4200` to see the zoneless demo.

## 📁 **Project Structure**

```
src/app/features/zoneless-cd/
├── zoneless-change-detection.component.ts    # Main component
├── child-one.component.ts                    # Child component 1
├── child-two.component.ts                    # Child component 2
├── data.service.ts                           # Shared HTTP service
└── [template and style files]
```

## 🎨 **Components**

### **ZonelessChangeDetectionComponent**
- Signal-based counter and timer
- HTTP data fetching with signals
- Professional UI with cards and tables

### **Child Components**
- **Child One**: HTTP data with async pipe
- **Child Two**: HTTP data with array storage + timer

## 🔧 **Key Differences from Zone.js**

| Feature | Zone.js | Zoneless |
|---------|---------|----------|
| **Change Detection** | Automatic | Manual |
| **Bundle Size** | Larger | Smaller |
| **Performance** | Good | Excellent |
| **Complexity** | Lower | Higher |
| **Signals Required** | Optional | Required |

## 🎯 **Learning Objectives**

1. **Understand Zoneless**: See how Angular works without Zone.js
2. **Signal Usage**: Learn how signals enable reactivity
3. **Manual Detection**: Understand when change detection is triggered
4. **Performance Benefits**: Experience faster bundle loading
5. **Modern Angular**: Use the latest Angular features

## 🎉 **Result**

This demo shows how modern Angular applications can work without Zone.js, providing better performance and smaller bundle sizes while maintaining full functionality!
