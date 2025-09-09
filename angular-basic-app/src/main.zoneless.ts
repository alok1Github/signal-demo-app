import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfigZoneless } from './app/app.config.zoneless';

bootstrapApplication(App, appConfigZoneless)
  .catch((err) => console.error(err)); 