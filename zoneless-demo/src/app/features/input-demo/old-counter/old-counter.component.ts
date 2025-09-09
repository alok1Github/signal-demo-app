import { Component, Input, OnInit, OnChanges, SimpleChanges, signal, computed , effect, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-old-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './old-counter.component.html',
  styleUrl: './old-counter.component.scss'
})
export class OldCounterComponent  {
  // Signals
  initialValue = input(0);
  inputValue = signal('');
  previousValue = signal('');
  count = signal(0);

 // reactive context
  doubledValue = computed(() => Number(this.inputValue()) * 2);
  effect = effect(() => {
    this.count.set(this.initialValue());
    console.log('🔄 Old Way - Component initialized with:', this.initialValue());
  });

  // Dom Events

  onInputChange(event: any) {
    this.previousValue.set(this.inputValue());
    this.inputValue.set(event.target.value);
  }

  increment() {
    this.count.update(count => count + 1);
  }

}
