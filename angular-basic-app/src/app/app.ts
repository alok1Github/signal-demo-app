import { Component, AfterViewChecked, ApplicationRef } from '@angular/core';

import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewChecked {
  title = 'Zone.js Change Detection Demo';
  cdTick = 0;
  globalTick = 0;

  constructor(appRef: ApplicationRef) {
    const orig = appRef.tick.bind(appRef);
    appRef.tick = () => {
      this.globalTick++;
      return orig();
    };
  }

  ngAfterViewChecked(): void {
    this.cdTick++;
  }
}
