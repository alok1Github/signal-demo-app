import { ChangeDetectionStrategy, Component, inject, input, AfterViewChecked, Input } from '@angular/core';
import { DataService, Member } from './data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-zoneless-child-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child-one.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './child-one.component.scss'
})
export class ZonelessChildOneComponent implements AfterViewChecked {
  readonly dataService = inject(DataService);
  @Input() parentData: string = '';
  @Input() extraInfo: string = '';
  readonly members$ = this.dataService.getData();
  renderTick = 0;

  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 