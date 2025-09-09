import { Component, AfterViewChecked, ApplicationRef , ViewChild, ElementRef} from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewChecked {
  title = 'Zoneless Change Detection Demo';

  @ViewChild('cdCount', { static: true }) cdCountRef!: ElementRef<HTMLSpanElement>;
  @ViewChild('globalCount', { static: true }) globalCountRef!: ElementRef<HTMLSpanElement>;

  private cdCount = 0;
  private globalCount = 0;
  
  constructor(appRef: ApplicationRef) {
    const orig = appRef.tick.bind(appRef);
    appRef.tick = () => {
      this.globalCountRef.nativeElement.textContent = String(++this.globalCount);
      return orig();
    };  
  }

  ngAfterViewChecked(): void {
    this.cdCountRef.nativeElement.textContent = String(++this.cdCount);
  }
}
