import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OldCounterComponent } from '../old-counter/old-counter.component';
import { NewCounterComponent } from '../new-counter/new-counter.component';

@Component({
  selector: 'app-counter-comparison',
  standalone: true,
  imports: [CommonModule, OldCounterComponent, NewCounterComponent],
  templateUrl: './counter-comparison.component.html',
  styleUrl: './counter-comparison.component.scss'
})
export class CounterComparisonComponent {
  initialValue = 5;

  onInitialValueChange(event: any) {
    const value = event.target.value;
    this.initialValue = value ? Number(value) : 0;
    console.log('🔄 Parent - Initial value changed to:', this.initialValue);
  }
} 