import { Component, signal, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildComponent } from '../child/child.component';
import { CrudService, User } from '../../../SignalsCrudDemo/crud.service';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, ChildComponent],
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.scss']
})
export class ParentComponent {
  
  // Simple UI State in signals
  userName = signal('');
  userAge = signal(0);
  
  // Computed signal
  userInfo = computed(() => `${this.userName()} (${this.userAge()})`);
  
  // Validation state (computed, not set by effects)
  isValid = computed(() => {
    const name = this.userName();
    const age = this.userAge();
    return name && name.trim().length > 0 && age >= 0 && age <= 150;
  });
  
  validationMessage = computed(() => {
    if (!this.isValid()) {
      const name = this.userName();
      const age = this.userAge();
      if (!name || name.trim().length === 0) return 'Name is required';
      if (age < 0 || age > 150) return 'Age must be between 0 and 150';
    }
    return 'User data is valid';
  });
  
  constructor() {
    // Effect 1: Just log when user data changes
    effect(() => {
      const name = this.userName();
      const age = this.userAge();
      if (name && age > 0) {
        console.log('Parent effect - user data changed:', { name, age });
      }
    });
    
    // Effect 2: Log to console when validation state changes
    effect(() => {
      const valid = this.isValid();
      const message = this.validationMessage();
      console.log('Parent effect - validation state:', { valid, message });
    });
  }
  
  updateUser() {
    this.userName.set('John Doe');
    this.userAge.set(30);
  }
  
  clearUser() {
    this.userName.set('');
    this.userAge.set(0);
  }
} 