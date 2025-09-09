import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from './crud.service';

@Component({
  selector: 'app-signals-crud-child-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './signals-crud.child-list.component.html',
  styleUrl: './signals-crud.child-list.component.scss'
})
export class SignalsCrudChildListComponent {
  users = input.required<User[]>();
  select = output<User>();
} 