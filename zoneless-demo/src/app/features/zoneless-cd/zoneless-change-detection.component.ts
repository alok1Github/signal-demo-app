import { ChangeDetectionStrategy, Component, inject, OnInit, OnDestroy, AfterViewChecked, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZonelessChildTwoComponent } from './child-two.component';
import { DataService } from './data.service';
import { ZonelessChildOneComponent } from './child-one.component';

@Component({
  selector: 'app-zoneless-change-detection',
  standalone: true,
  imports: [CommonModule, ZonelessChildTwoComponent, ZonelessChildOneComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zoneless-change-detection.component.html',
  styleUrl: './zoneless-change-detection.component.scss'
})
export class ZonelessChangeDetectionComponent implements OnInit, OnDestroy {
  tick = 0;
  counter = 0;
  renderTick = 0;
  readonly dataService = inject(DataService);
  inputData ='Hello from Zoneless Parent';
  extraInfo: string = 'Extra info from parent';

  private onScroll = () => {};
  private onResize = () => {};
  private onMouseMove = () => {};

  ngOnInit() {
    setInterval(() => {
      this.tick += 1;
    }, 1000);

    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('mousemove', this.onMouseMove, { passive: true });
  }  
  updateInputData(newData: string) { this.inputData = newData; }
  updateExtraInfo(newData: string) { this.extraInfo = newData; }
  
  incrementCounter() { this.counter++; }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
  }
} 