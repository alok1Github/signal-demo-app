import { Component, inject, ChangeDetectionStrategy, input, AfterViewChecked } from '@angular/core';
import { DataService, Member } from '../default-cd/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-onpush-child-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child-one.component.html',
  styleUrl: './child-one.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnPushChildOneComponent implements AfterViewChecked {
  private dataService = inject(DataService);

  // Input data from parent
  parentData = input<string>('');
  extraInfo = input<string>('');

  // Data retrieved from HTTP with async pipe
  // The async pipe schedules change detection when an
  // item is emitted into the observable
  members$ = this.dataService.getData();

  renderTick = 0;
  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 