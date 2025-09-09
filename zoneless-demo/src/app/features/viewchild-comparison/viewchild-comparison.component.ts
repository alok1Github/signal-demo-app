import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Parent1TraditionalComponent } from './parent1-traditional/parent1-traditional.component';
import { Parent2SignalComponent } from './parent2-signal/parent2-signal.component';

@Component({
  selector: 'app-viewchild-comparison',
  standalone: true,
  imports: [CommonModule, Parent1TraditionalComponent, Parent2SignalComponent],
  templateUrl: './viewchild-comparison.component.html',
  styleUrls: ['./viewchild-comparison.component.scss']
})
export class ViewChildComparisonComponent {
} 