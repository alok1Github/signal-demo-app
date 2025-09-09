# Input Demo - Old vs New Angular Approaches

This demo showcases the difference between the traditional Angular approach (decorators + lifecycle hooks) and the new signals approach.

## Components

### 1. Old Counter Component (`old-counter`)
- **File**: `old-counter.component.ts`
- **Approach**: Uses `@Input()` decorator, implements `OnInit` and `OnChanges`
- **Features**:
  - Manual state management
  - Explicit lifecycle hooks
  - Manual reactivity handling
  - Traditional Angular patterns

### 2. New Counter Component (`new-counter`)
- **File**: `new-counter.component.ts`
- **Approach**: Uses Angular signals (`signal`, `computed`, `effect`)
- **Features**:
  - Automatic reactivity
  - Computed values
  - Effects for side effects
  - Modern Angular patterns

### 3. Counter Comparison Component (`counter-comparison`)
- **File**: `counter-comparison.component.ts`
- **Purpose**: Displays both approaches side by side for easy comparison

## Key Differences Demonstrated

| Aspect | Old Way | New Way |
|--------|---------|---------|
| **Input Handling** | `@Input()` decorator | `@Input()` setter with signal |
| **State Management** | Class properties | `signal()` functions |
| **Computed Values** | Manual calculation | `computed()` functions |
| **Lifecycle** | `ngOnInit`, `ngOnChanges` | `effect()` functions |
| **Reactivity** | Manual updates | Automatic updates |

## How to Use

1. Navigate to `/input-demo` in your app
2. Compare the two counter implementations side by side
3. Try entering numbers in the input fields
4. Click the increment buttons
5. Watch the console for lifecycle logs

## Console Output

- **Old Way**: Logs when `ngOnInit` and `ngOnChanges` are called
- **New Way**: Logs when the count signal changes via `effect()`

## File Structure

```
input-demo/
├── old-counter/
│   ├── old-counter.component.ts
│   ├── old-counter.component.html
│   └── old-counter.component.scss
├── new-counter/
│   ├── new-counter.component.ts
│   ├── new-counter.component.html
│   └── new-counter.component.scss
├── counter-comparison/
│   ├── counter-comparison.component.ts
│   ├── counter-comparison.component.html
│   └── counter-comparison.component.scss
├── index.ts
└── README.md
```

## Benefits of Each Approach

### Old Way (Decorators + Lifecycle)
- ✅ Familiar to Angular developers
- ✅ Explicit control over lifecycle
- ✅ Clear separation of concerns
- ❌ Manual state management
- ❌ More boilerplate code

### New Way (Signals)
- ✅ Automatic reactivity
- ✅ Less boilerplate
- ✅ Better performance
- ✅ Computed values
- ❌ New learning curve
- ❌ Different mental model

This demo helps developers understand when and why to use each approach in their Angular applications. 