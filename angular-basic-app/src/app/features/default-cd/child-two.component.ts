import { Component, inject, input, AfterViewChecked, Input, ChangeDetectionStrategy } from '@angular/core';
import { DataService, Member } from './data.service';

@Component({
  selector: 'app-child-two',
  standalone: true,
  templateUrl: './child-two.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './child-two.component.scss'
})
export class ChildTwoComponent implements AfterViewChecked {
  private dataService = inject(DataService);
  // Input data from parent
  @Input() parentData = '';
  //parentData = input<string>('');
 // extraInfo = input<string>('');

  // Data retrieved from HTTP and stored in an array
  members: Member[] = [];
  sub = this.dataService.getData().subscribe(
    (m: Member[]) => {
      this.members = m;
    //  console.log('members:', this.members);
    }
  );

  renderTick = 0;
  ngAfterViewChecked(): void {
    this.renderTick++;
  }

  get CalcaulateanotherValue() {
    console.log('CalcaulateValue from child two');
    return "CalcaulateValue from child two";
  }
} 