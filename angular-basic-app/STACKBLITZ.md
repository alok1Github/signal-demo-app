# StackBlitz Setup Instructions

## 🚀 **For StackBlitz Compatibility**

### **Use Zone.js for All Components**

For StackBlitz, simply use the regular `src/main.ts` file as is:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

### **How It Works**

All components will use Zone.js change detection, but demonstrate different strategies:

- **`/default`** → Default Change Detection (Zone.js + automatic detection)
- **`/onpush`** → OnPush Change Detection (Zone.js + OnPush strategy)
- **`/zoneless`** → Zoneless Concepts (Zone.js + Signals + OnPush strategy)

### **Key Differences**

| Component | Change Detection | Strategy | Features |
|-----------|-----------------|----------|----------|
| **Default** | Zone.js | Default | Automatic detection |
| **OnPush** | Zone.js | OnPush | Manual detection triggers |
| **Zoneless** | Zone.js | OnPush + Signals | Signal-based reactivity |

## 🎯 **Why This Approach Works**

✅ **StackBlitz Compatible**: Works perfectly in StackBlitz
✅ **No Configuration Issues**: Single bootstrap configuration
✅ **Educational Value**: Still demonstrates different strategies
✅ **Same Functionality**: All features work identically
✅ **Easy Testing**: Just navigate between routes

## 🎉 **Result**

Your StackBlitz app will work perfectly and demonstrate the key differences between change detection strategies! 