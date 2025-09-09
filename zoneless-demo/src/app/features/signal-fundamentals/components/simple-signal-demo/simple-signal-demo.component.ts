import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simple-signal-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="simple-demo">
      <h2>Simple Signal Demo</h2>
      
      <!-- 1. Writable Signal -->
      <section>
        <h3>1. Writable Signal</h3>
        <p>Count: {{ count() }}</p>
        <button (click)="increment()">+</button>
        <button (click)="decrement()">-</button>
        <button (click)="reset()">Reset</button>
      </section>

      <!-- 2. Computed Signal -->
      <section>
        <h3>2. Computed Signal</h3>
        <p>Double count: {{ doubleCount() }}</p>
        <p>Is even: {{ isEven() }}</p>
      </section>

      <!-- 3. Effect -->
      <section>
        <h3>3. Effect (Check Console)</h3>
        <p>Effects automatically run when signals change</p>
        <p>Current count: {{ count() }}</p>
      </section>

      <!-- 4. Linked Signals -->
      <section>
        <h3>4. Linked Signals</h3>
        <p>Message: {{ message() }}</p>
        <p>Linked message: {{ linkedMessage() }}</p>
        <input 
          [value]="message()" 
          (input)="setMessage($any($event.target).value)"
          placeholder="Type something..."
        >
      </section>

      <!-- 5. Signal with Objects -->
      <section>
        <h3>5. Signal with Objects</h3>
        <p>User: {{ user().name }} ({{ user().age }} years old)</p>
        <button (click)="updateUser()">Update User</button>
        <button (click)="updateAge()">Update Age Only</button>
      </section>
    </div>
  `,
  styles: [`
    .simple-demo {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, sans-serif;
    }
    
    section {
      background: #f5f5f5;
      padding: 20px;
      margin: 20px 0;
      border-radius: 8px;
      border: 1px solid #ddd;
    }
    
    h2, h3 {
      color: #333;
      margin-top: 0;
    }
    
    button {
      background: #007bff;
      color: white;
      border: none;
      padding: 8px 16px;
      margin: 5px;
      border-radius: 4px;
      cursor: pointer;
    }
    
    button:hover {
      background: #0056b3;
    }
    
    input {
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
      width: 200px;
    }
    
    p {
      margin: 10px 0;
      font-size: 16px;
    }
  `]
})
export class SimpleSignalDemoComponent {
  // 1. Writable Signal - Basic state
  count = signal(0);

  // 2. Computed Signal - Derived value
  doubleCount = computed(() => this.count() * 2);
  isEven = computed(() => this.count() % 2 === 0);

  // 3. Signal with string
  message = signal('Hello Signals!');

  // 4. Linked Signal - depends on message
  linkedMessage = computed(() => `Linked: ${this.message()}`);

  // 5. Signal with object
  user = signal({ name: 'John', age: 25 });

  constructor() {
    // Effect: runs automatically when count changes
    effect(() => {
      console.log('Count changed to:', this.count());
      console.log('Double count is:', this.doubleCount());
      console.log('Is even:', this.isEven());
    });

    // Effect: runs when message changes
    effect(() => {
      console.log('Message changed to:', this.message());
    });
  }

  // Methods to update signals
  increment() {
    this.count.update(count => count + 1);
  }

  decrement() {
    this.count.update(count => count - 1);
  }

  reset() {
    this.count.set(0);
  }

  setMessage(newMessage: string) {
    this.message.set(newMessage);
  }

  updateUser() {
    this.user.update(user => ({ ...user, name: 'Jane', age: 30 }));
  }

  updateAge() {
    this.user.update(user => ({ ...user, age: user.age + 1 }));
  }
} 