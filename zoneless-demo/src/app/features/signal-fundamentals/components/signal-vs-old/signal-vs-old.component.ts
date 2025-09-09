import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signal-vs-old',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signal-vs-old.component.html',
  styleUrl: './signal-vs-old.component.scss'
})
export class SignalVsOldComponent {
  // Signal-based data (NEW WAY)
  data = signal([
    { name: 'Item 1', price: 10 },
    { name: 'Item 2', price: 20 },
    { name: 'Item 3', price: 30 }
  ]);

  // Computed signals
  dataCount = computed(() => this.data().length);
  total = computed(() => 
    this.data().reduce((sum, item) => sum + item.price, 0)
  );

  constructor() {
    // Effect: automatically logs when data changes
    effect(() => {
      console.log('🔄 Data updated:', this.data());
      console.log('📊 Count:', this.dataCount());
      console.log('💰 Total:', this.total());
    });
  }

  updateData() {
    this.data.update(items => 
      items.map(item => ({ ...item, price: item.price + 5 }))
    );
  }

  addItem() {
    const newItem = {
      name: `Item ${this.data().length + 1}`,
      price: Math.floor(Math.random() * 50) + 10
    };
    this.data.update(items => [...items, newItem]);
  }

  clearData() {
    this.data.set([]);
  }

  trackByFn(index: number, item: any) {
    return item.name;
  }
} 