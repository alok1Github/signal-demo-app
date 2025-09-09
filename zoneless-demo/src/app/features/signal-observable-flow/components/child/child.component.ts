import { Component, signal, computed, effect, inject, input, output, linkedSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { CrudService, User } from '../../../SignalsCrudDemo/crud.service';
import { map, switchMap, delay, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent {
  private crudService = inject(CrudService);
  
  // Local signals
  userName = signal('Alice');
  userAge = signal(25);
  
  // Load users
  users$ = this.crudService.getUsers();
  users = toSignal(this.users$, { initialValue: [] as User[] });
  
  // Selected user
  selectedUserId = signal<number | null>(null);
  isDropdownOpen = signal(false);
  
  selectedUser = computed(() => {
    const userId = this.selectedUserId();
    const allUsers = this.users();
    return allUsers.find(user => user.id === userId) || null;
  });
  
  // Convert to observable and process with switchMap
  selectedUser$ = toObservable(this.selectedUser);
  
  processedUser$ = this.selectedUser$.pipe(
    switchMap(user => {
      if (!user) return of(null);
      return of(user).pipe(
        delay(300),
        map(u => ({
          name: u.name.toUpperCase(),
          age: u.id * 2
        }))
      );
    })
  );

 /*  processedUser = linkedSignal(() => {
    const user = this.selectedUser();
    if (!user) return null;
    return {
      name: user.name.toUpperCase(),
      age: user.id * 2,
      category: user.id > 2 ? 'Senior' : 'Junior'
    };
  }); */
  
  // Convert back to signal
  processedUser = toSignal(this.processedUser$, { initialValue: null });
  
  // Simple computed signals
  processedUserName = computed(() => this.userName().toUpperCase());
  processedUserAge = computed(() => this.userAge() * 2);
  
  constructor() {
    // Auto-select first user
    effect(() => {
      const users = this.users();
      if (users.length > 0 && !this.selectedUserId()) {
        this.selectedUserId.set(users[0].id);
      }
    });    
   
  }
  
  toggleDropdown() {
    this.isDropdownOpen.update(open => !open);
  }
  
  selectUser(userId: number) {
    this.selectedUserId.set(userId);
    this.isDropdownOpen.set(false);
    
    // Update local signals
    const user = this.users().find(u => u.id === userId);
    if (user) {
      this.userName.set(user.name);
      this.userAge.set(user.id);     
    
    }
  }
} 