import { ChangeDetectionStrategy, Component, inject, signal, AfterViewChecked, input, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../zoneless-cd/data.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-zoneless-with-signals-default-child-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './zoneless-with-signals-default.child-one.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './zoneless-with-signals-default.child-one.component.scss'
})
export class ZonelessWithSignalsDefaultChildOneComponent implements AfterViewChecked {
  private dataService = inject(DataService);

  parentData = input<string>('');
  extraInfo = input<string>('');
  membersSignal = toSignal(this.dataService.getData(), { initialValue: [] });

  inputUpdates = signal(0);

  renderTick = 0;
  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 