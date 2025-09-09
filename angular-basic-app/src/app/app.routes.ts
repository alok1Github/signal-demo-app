import { Routes } from '@angular/router';
import { DefaultChangeDetectionComponent } from './features/default-cd/default-change-detection.component';
import { OnPushChangeDetectionComponent } from './features/onpush-cd/onpush-change-detection.component';
import { ZoneCrudComponent } from './features/zone-crud-demo/zone-crud.component';

export const routes: Routes = [
  { path: '', redirectTo: '/default', pathMatch: 'full' },
  { path: 'default', component: DefaultChangeDetectionComponent },
  { path: 'onpush', component: OnPushChangeDetectionComponent },
  { path: 'zone-crud', component: ZoneCrudComponent }
];
