import { ChangeDetectionStrategy, Component, OnInit, inject, signal, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrudService, User } from './crud.service';
import { SignalsCrudChildListComponent } from './signals-crud.child-list.component';
import { SignalsCrudChildDetailComponent } from './signals-crud.child-detail.component';

@Component({
  selector: 'app-signals-crud',
  standalone: true,
  imports: [CommonModule, SignalsCrudChildListComponent, SignalsCrudChildDetailComponent],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './signals-crud.component.html',
  styleUrl: './signals-crud.component.scss'
})
export class SignalsCrudComponent implements OnInit, AfterViewInit {
  private crud = inject(CrudService);

   users = signal<User[]>([]);
   users2 =signal<User[]>([]);
  tick = signal(0);
  selectedUser = signal<User | null>(null);

  @ViewChild('noopNative', { static: false }) noopNative?: ElementRef<HTMLButtonElement>;

  ngOnInit(): void {
    this.crud.getUsers().subscribe(list => this.users.set(list));
//    setInterval(() => {
//      this.tick.update(v => v + 1);
//    }, 1000);
  }

  ngAfterViewInit(): void {
    // Native listener that does not go through Angular's event plugin
    if (this.noopNative?.nativeElement) {
      this.noopNative.nativeElement.addEventListener('click', (e) => {
        // Intentionally empty: no state changes, no Angular scheduling
        e.preventDefault();
      });
    }
  }

  selectUser(user: User) {
    this.selectedUser.set(user);
  }

  CalcaulateValue() {
    console.log('CalcaulateValue from parent');
  }

  refresh() {
    this.crud.getUsers().subscribe(list => this.users.set(list));
  }

  saveUser(updated: User) {
    this.crud.updateUser(updated).subscribe(res => {
      const newList = this.users().map(u => u.id === res.id ? res : u);
      this.users.set(newList);
      this.selectedUser.set(res);
    });
  }

  noop() {}
} 