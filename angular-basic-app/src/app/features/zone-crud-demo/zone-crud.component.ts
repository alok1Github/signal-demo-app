import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZoneCrudService, User } from './zone-crud.service';
import { ZoneCrudChildListComponent } from './zone-crud.child-list.component';
import { ZoneCrudChildDetailComponent } from './zone-crud.child-detail.component';

@Component({
  selector: 'app-zone-crud',
  standalone: true,
  imports: [CommonModule, ZoneCrudChildListComponent, ZoneCrudChildDetailComponent],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './zone-crud.component.html',
  styleUrl: './zone-crud.component.scss'
})
export class ZoneCrudComponent implements OnInit, OnDestroy {
  users: User[] = [];
  selectedUser: User | null = null;
  message = '';
  showBell = false;
  tick = 0;
  private tickIntervalId: any;

  constructor(private crud: ZoneCrudService) {}

  ngOnInit(): void {
    this.refresh();
  }

  ngOnDestroy(): void {
    if (this.tickIntervalId) {
      clearInterval(this.tickIntervalId);
    }
  }

  refresh() {
    this.crud.getUsers().subscribe(list => {
      this.users = list;
    });
  }

  selectUser(u: User) {
    this.selectedUser = u;
  }

  saveUser(u: User) {
    this.crud.updateUser(u).subscribe(res => {
      this.users = this.users.map(x => x.id === res.id ? res : x);
      this.selectedUser = res;
    });
  }
} 