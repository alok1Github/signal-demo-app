import { ChangeDetectionStrategy, Component, OnInit, OnDestroy, inject, signal, afterEveryRender, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../zoneless-cd/data.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ZonelessWithSignalsChildOneComponent } from './zoneless-with-signals.child-one.component';
import { ZonelessWithSignalsChildTwoComponent } from './zoneless-with-signals.child-two.component';

@Component({
  selector: 'app-zoneless-with-signals',
  standalone: true,
  imports: [CommonModule, ZonelessWithSignalsChildOneComponent, ZonelessWithSignalsChildTwoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zoneless-with-signals.component.html',
  styleUrl: './zoneless-with-signals.component.scss'
})
export class ZonelessWithSignalsComponent implements OnInit, OnDestroy {
  readonly dataService = inject(DataService);
  readonly cdr = inject(ChangeDetectorRef);
  readonly tick = signal('Signal Data');
  readonly counter = signal(0);
  readonly ticks2 = signal(0);
  readonly inputData = signal('Hello from Zoneless+Signals Parent');
  readonly extraData = signal('Hello from Zoneless+Signals Parent');

  private renderCount = 0;
  @ViewChild('renderCount', { static: true }) renderCountRef!: ElementRef<HTMLSpanElement>;

  private onScroll = () => {};
  private onResize = () => {};
  private onMouseMove = () => {};

  readonly membersSignal = toSignal(this.dataService.getData(), { initialValue: [] });


  constructor() {
    afterEveryRender(() => {
      this.renderCount += 1;
      const el = this.renderCountRef?.nativeElement;
      if (el) el.textContent = String(this.renderCount);
    });
  }

  ngOnInit(): void {
    setInterval(() => {
       this.tick.set("Value changd with signal");      
     }, 3000);
     setInterval(() => {
    this.ticks2.update(v => v +1);    
     },5000);

    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('mousemove', this.onMouseMove, { passive: true });
   }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
  }

  updateInputData(newData: string) { this.inputData.set(newData); }
  updateExtraData(newData: string) { this.extraData.set(newData); }

  incrementCounter() {
    this.counter.update(v => v + 1);
  } 
} 