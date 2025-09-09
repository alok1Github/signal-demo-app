import { Routes } from '@angular/router';
import { ZonelessChangeDetectionComponent } from './features/zoneless-cd/zoneless-change-detection.component';
import { ZonelessWithSignalsComponent } from './features/ZonelessWithSignalsComponent/zoneless-with-signals.component';
import { SignalsCrudComponent } from './features/SignalsCrudDemo/signals-crud.component';
import { ZonelessWithSignalsDefaultComponent } from './features/ZonelessWithSignalsDefaultComponent/zoneless-with-signals-default.component';
import { StartWithSignalComponent } from './features/signalFudmentals/start-with-signal.component';
import { SignalFeatureComponent } from './features/signalFudmentals/signal-feature.component';
import { SignalVsOldComponent } from './features/signal-fundamentals/components/signal-vs-old/signal-vs-old.component';
import { CounterComparisonComponent } from './features/input-demo/counter-comparison/counter-comparison.component';
import { OldCounterComponent } from './features/input-demo/old-counter/old-counter.component';
import { NewCounterComponent } from './features/input-demo/new-counter/new-counter.component';
import { ViewChildComparisonComponent } from './features/viewchild-comparison/viewchild-comparison.component';
import { ParentComponent } from './features/signal-observable-flow';

export const routes: Routes = [
  { path: '', redirectTo: '/zoneless', pathMatch: 'full' },
  { path: 'zoneless', component: ZonelessChangeDetectionComponent },
  { path: 'zoneless-with-signals-default', component: ZonelessWithSignalsDefaultComponent },
  { path: 'zoneless-with-signals', component: ZonelessWithSignalsComponent },
  { path: 'signals-crud', component: SignalsCrudComponent },
  { path: 'signal-fundamentals/start', component: StartWithSignalComponent },
  { path: 'signal-fundamentals/feature', component: SignalFeatureComponent },
  { path: 'signal-fundamentals/vs-old', component: SignalVsOldComponent },
  { path: 'input-demo', component: CounterComparisonComponent },
  { path: 'input-demo/old-counter', component: OldCounterComponent },
  { path: 'input-demo/new-counter', component: NewCounterComponent },
  { path: 'viewchild-comparison', component: ViewChildComparisonComponent },
  { path: 'signal-flow', component: ParentComponent },
];
