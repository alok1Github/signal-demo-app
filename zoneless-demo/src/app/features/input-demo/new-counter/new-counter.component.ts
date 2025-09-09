import { Component, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './new-counter.component.html',
  styleUrl: './new-counter.component.scss'
})
export class NewCounterComponent {
  // Modern way: using input() function instead of @Input decorator
  initialValue = input<number>(0);

  inputValue = signal('');
  doubledValue = computed(() => Number(this.inputValue()) * 2);
  previousValue = signal('');
  count = signal(0);

  // First effect: logs count changes
  // effect = effect(() => console.log('⚡ New Way - Count changed to:', this.count()));
  
  // Second effect: automatically syncs initialValue with count
  effect2 = effect(() => {
    this.count.set(this.initialValue());
   // console.log('⚡ New Way - Initial value changed to:', this.initialValue());
  });

  onInputChange(event: any) {
    this.previousValue.set(this.inputValue());
    this.inputValue.set(event.target.value);
  }

  increment() {
    this.count.update(c => c + 1);
  }
} 