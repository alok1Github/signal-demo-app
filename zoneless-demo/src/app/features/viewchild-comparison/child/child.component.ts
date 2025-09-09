import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrudService, User } from '../../SignalsCrudDemo/crud.service';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent {
  private crudService = inject(CrudService);
  
  users = signal<User[]>([]);
  usersLoading = signal(false);
  
  constructor() {  
    this.loadUsers();
  }
  
  loadUsers() {
    this.usersLoading.set(true);
    this.crudService.getUsers().subscribe({
      next: (users) => {      
        this.users.set(users);
        this.usersLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.usersLoading.set(false);
      }
    });
  }
  
  getUsers() {
    return this.users();
  }
  
  isUsersLoading() {
    return this.usersLoading();
  }
} 