import { ChangeDetectionStrategy, Component, inject, signal, AfterViewChecked, input, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Member } from '../zoneless-cd/data.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-zoneless-with-signals-child-two',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './zoneless-with-signals.child-two.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './zoneless-with-signals.child-two.component.scss'
})
export class ZonelessWithSignalsChildTwoComponent implements AfterViewChecked {
  readonly dataService = inject(DataService);
  readonly parentData = input<string>('');
  readonly members = toSignal(this.dataService.getData(), { initialValue: [] });
  renderTick = 0;

  constructor() {
    console.log('Input functions parentData form constructor', this.parentData());
    effect(() => {
      console.log('Input functions parentData from effect', this.parentData());
    });
  }
  ngAfterViewChecked(): void { this.renderTick++; }
} 