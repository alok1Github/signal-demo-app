import { Component, Input, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './new-counter.component.html',
  styleUrl: './new-counter.component.scss'
})
export class NewCounterComponent {
  @Input() set initialValue(value: number) {
    this.count.set(value);
  }

  inputValue = signal('');
  doubledValue = computed(() => Number(this.inputValue()) * 2);
  previousValue = signal('');
  count = signal(0);

  constructor() {
    effect(() => {
      console.log('⚡ New Way - Count changed to:', this.count());
    });
  }

  onInputChange(event: any) {
    this.previousValue.set(this.inputValue());
    this.inputValue.set(event.target.value);
  }

  increment() {
    this.count.update(c => c + 1);
  }
} 