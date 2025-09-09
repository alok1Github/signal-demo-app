import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from './zone-crud.service';

@Component({
  selector: 'app-zone-crud-child-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './zone-crud.child-detail.component.html',
  styleUrl: './zone-crud.child-detail.component.scss'
})
export class ZoneCrudChildDetailComponent {
  @Input() user: User | null = null;
  @Output() save = new EventEmitter<User>();

  commit() {
    if (this.user) this.save.emit(this.user);
  }
} 