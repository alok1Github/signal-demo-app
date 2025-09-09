import { ChangeDetectionStrategy, Component, inject, input, AfterViewChecked, Input } from '@angular/core';
import { DataService, Member } from './data.service';

@Component({
  selector: 'app-zoneless-child-two',
  standalone: true,
  templateUrl: './child-two.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './child-two.component.scss',
})
export class ZonelessChildTwoComponent implements AfterViewChecked { 
  private dataService = inject(DataService);  
  @Input() parentData: string = '';
  members: Member[] = [];
  renderTick = 0;

  sub = this.dataService.getData().subscribe(
    (m: Member[]) => this.members = m
  );
  
  ngAfterViewChecked(): void {
    this.renderTick++;
  }
} 