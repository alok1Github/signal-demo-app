import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

@Component({
  selector: 'app-start-with-signal',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './start-with-signal.component.html',
  styleUrl: './start-with-signal.component.scss'
})
export class StartWithSignalComponent {  
  // Simple signals
  readonly count = signal(0);
  
  readonly message = signal('Hello Signals');
  readonly user = signal(10);

  readonly drived = computed(() => this.count() + this.user());

  increment() {    
    this.count.update(v => v + 1);
    this.user.set(this.user() + 1);
  }

  setMessage(newMsg: string) {
    this.message.set(newMsg);
  }

  // Realistic example: products + filters
  readonly products = signal<Product[]>([
    { id: 1, name: 'Keyboard', price: 39.99, inStock: true },
    { id: 2, name: 'Mouse', price: 24.5, inStock: true },
    { id: 3, name: 'Monitor', price: 189.0, inStock: false },
    { id: 4, name: 'USB-C Cable', price: 9.99, inStock: true },
    { id: 5, name: 'Headphones', price: 79.0, inStock: true }
  ]);

  // UI filter inputs (mutable) - Signals anything which is bounded to the DOM 
  readonly search = signal('');
  readonly minPrice = signal(0);
  
  readonly inStockOnly = signal(false);

  // View-model: products after applying filters
  readonly filteredProducts = computed(() => {
    const term = this.search().toLowerCase().trim();
    const min = this.minPrice();
    const only = this.inStockOnly();
    return this.products().filter(p =>
      p.price >= min &&
      (!only || p.inStock) &&
      (!term || p.name.toLowerCase().includes(term))
    );
  });

  // Derived stats from the filtered list
  readonly totalCount = computed(() => this.filteredProducts().length);
  readonly totalPrice = computed(() => this.filteredProducts().reduce((sum, p) => sum + p.price, 0));
  readonly averagePrice = computed(() => this.totalCount() ? this.totalPrice() / this.totalCount() : 0);
  readonly canCheckout = computed(() => this.totalCount() > 0 && this.filteredProducts().every(p => p.inStock));

  setSearch(term: string) {
    this.search.set(term);
  }

  setMinPrice(value: number) {
    this.minPrice.set(isNaN(value) ? 0 : value);
  }

  setInStockOnly(checked: boolean) {
    this.inStockOnly.set(checked);
  }

  toggleStock(id: number) {
    this.products.update(list => list.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p));
  }

  addRandomProduct() {
    const id = Math.max(0, ...this.products().map(p => p.id)) + 1;
    const names = ['Webcam', 'Microphone', 'Laptop Stand', 'HDMI Cable', 'Speaker'];
    const name = names[Math.floor(Math.random() * names.length)];
    const price = Math.round((10 + Math.random() * 200) * 100) / 100;
    const inStock = Math.random() > 0.3;
    this.products.update(list => [...list, { id, name, price, inStock }]);
  }

  constructor() {
    // Example effect: log when filters change
    console.log('search outiside effects :',this.count());
    console.log('search outiside effects :',this.search());
    
    effect(() => {
      // read signals to create dependency      
      const info = {
        search: this.search(),
        minPrice: this.minPrice(),
        inStockOnly: this.inStockOnly(),
        totalCount: this.totalCount(),
        totalPrice: this.totalPrice()
      };
      console.log('Filter changed:', info);
      console.log('count inside effect:', this.count());
    },);
  }
} 