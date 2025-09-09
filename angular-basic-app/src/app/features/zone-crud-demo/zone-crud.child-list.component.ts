import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from './zone-crud.service';

@Component({
  selector: 'app-zone-crud-child-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './zone-crud.child-list.component.html',
  styleUrl: './zone-crud.child-list.component.scss'
})
export class ZoneCrudChildListComponent {
  @Input() users: User[] = [];
  @Output() select = new EventEmitter<User>();
} 