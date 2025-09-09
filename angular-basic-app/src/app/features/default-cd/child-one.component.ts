import { Component, inject, input, AfterViewChecked, Input, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { DataService, Member } from './data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child-one.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './child-one.component.scss'
})
export class ChildOneComponent implements AfterViewChecked {
  private dataService = inject(DataService);
  // 1. @Input() need life cycle hook to react

  // Input data from parent
  @Input() parentData = '';
  @Input() extraInfo = '';
  //parentData = input<string>('');
  //extraInfo = input<string>('');

  // Data retrieved from HTTP with async pipe
  // The async pipe schedules change detection when an
  // item is emitted into the observable
  members$ = this.dataService.getData();
  constructor() {
    // console.log(' @Input()ddd',this.extraInfo + ' ' + this.parentData);
  }

  CalcaulateValue() {
    console.log('CalcaulateValue from Child One');
  }

  ngOnChanges(changes: SimpleChanges) {
   // console.log(' @Input() CuurentValue', changes['parentData'].currentValue);
   // console.log(' @Input() PreviousValue', changes['parentData'].previousValue);
  }

  renderTick = 0;
  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 