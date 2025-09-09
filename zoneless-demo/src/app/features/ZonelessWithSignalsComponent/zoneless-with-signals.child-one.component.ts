import { ChangeDetectionStrategy, Component, inject, signal, AfterViewChecked, input, effect, computed, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../zoneless-cd/data.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-zoneless-with-signals-child-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './zoneless-with-signals.child-one.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './zoneless-with-signals.child-one.component.scss'
})
export class ZonelessWithSignalsChildOneComponent implements AfterViewChecked {
  readonly dataService = inject(DataService);
  readonly parentData = input<string>('');
  readonly extraInfo = input<string>('');
  readonly members$ = this.dataService.getData();
  readonly inputChange = computed(() => this.parentData() + ' ' + "Test");
  renderTick = 0;

  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 