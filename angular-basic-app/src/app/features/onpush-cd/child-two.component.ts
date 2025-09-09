import { Component, inject, ChangeDetectionStrategy, input, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { DataService, Member } from '../default-cd/data.service';

@Component({
  selector: 'app-onpush-child-two',
  standalone: true,
  templateUrl: './child-two.component.html',
  styleUrl: './child-two.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnPushChildTwoComponent implements AfterViewChecked {
  currentTime = new Date().toLocaleTimeString();
  private dataService = inject(DataService);
  private cd = inject(ChangeDetectorRef);

  // Input data from parent
  parentData = input<string>('');
 // extraInfo = input<string>('');

  // Data retrieved from HTTP and stored in an array
  members: Member[] = [];

  sub = this.dataService.getData().subscribe(
    (m: Member[]) => {
      this.members = m;
    // this.cd.detectChanges();
    });
  

  renderTick = 0;
  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 