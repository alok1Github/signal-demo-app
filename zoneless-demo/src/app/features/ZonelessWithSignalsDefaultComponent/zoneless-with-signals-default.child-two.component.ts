import { ChangeDetectionStrategy, Component, inject, signal, AfterViewChecked, input, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Member } from '../zoneless-cd/data.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-zoneless-with-signals-default-child-two',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './zoneless-with-signals-default.child-two.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './zoneless-with-signals-default.child-two.component.scss'
})
export class ZonelessWithSignalsDefaultChildTwoComponent implements AfterViewChecked {
  readonly dataService = inject(DataService);
  readonly parentData = input<string>(''); 
  readonly inputUpdates = signal(0);
  readonly members = toSignal(this.dataService.getData(), { initialValue: [] });
  renderTick = 0;

  ngAfterViewChecked(): void {
    this.renderTick++;
  } 
} 