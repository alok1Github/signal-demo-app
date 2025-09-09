import { ChangeDetectionStrategy, Component, OnInit, inject, signal, afterEveryRender, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../zoneless-cd/data.service';
import { ZonelessWithSignalsDefaultChildOneComponent } from './zoneless-with-signals-default.child-one.component';
import { ZonelessWithSignalsDefaultChildTwoComponent } from './zoneless-with-signals-default.child-two.component';

@Component({
  selector: 'app-zoneless-with-signals-default',
  standalone: true,
  imports: [CommonModule, ZonelessWithSignalsDefaultChildOneComponent, ZonelessWithSignalsDefaultChildTwoComponent],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './zoneless-with-signals-default.component.html',
  styleUrl: './zoneless-with-signals-default.component.scss'
})
export class ZonelessWithSignalsDefaultComponent implements OnInit {
  readonly tick = signal('Signal Data');
  readonly counter = signal(0);
  readonly ticks2 = signal(0);
  readonly inputData = signal('Hello from Zoneless+Signals Parent');
  readonly extraData = signal('Hello from Zoneless+Signals Parent');


  readonly dataService = inject(DataService);
  readonly cdr = inject(ChangeDetectorRef);

  private renderCount = 0;
  @ViewChild('renderCount', { static: true }) renderCountRef!: ElementRef<HTMLSpanElement>;


  constructor() {
    afterEveryRender(() => {
      this.renderCount += 1;
      const el = this.renderCountRef?.nativeElement;
      if (el) el.textContent = String(this.renderCount);
    });
  }

  updateInputData(newData: string) { this.inputData.set(newData); }

  ngOnInit(): void {
   setInterval(() => {
      this.tick.set("Same Value"); // if we do not use signal, it will not update the value
    }, 4000);
    setInterval(() => {
      this.ticks2.update(v => v + 1); 
      // if we do not use signal, it will not update the value ,
      // but once trigger cd it will run to entire tree even in zoneless mode

     // this.cdr.markForCheck();
    },1000);
  }

  incrementCounter() {
    this.counter.update(v => v + 1);
  }

  updateExtraData(newData: string) { this.extraData.set(newData); }
} 