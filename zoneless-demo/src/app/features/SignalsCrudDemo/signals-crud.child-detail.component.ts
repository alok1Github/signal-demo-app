import { ChangeDetectionStrategy, Component, input, output, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from './crud.service';

@Component({
  selector: 'app-signals-crud-child-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './signals-crud.child-detail.component.html',
  styleUrl: './signals-crud.child-detail.component.scss'
})
export class SignalsCrudChildDetailComponent {
  user = input<User | null>(null);
  save = output<User>();

  draft = signal<User | null>(null);

  constructor() {
    effect(() => {
      this.draft.set(this.user());
    });
  } 
  get CalcaulateValue() {
    console.log('CalcaulateValue from child detail');
    return 'CalcaulateValue from child detail';
  }

  updateDraft<K extends keyof User>(key: K, value: User[K]) {
    const current = this.draft();
    if (!current) return;
    this.draft.set({ ...current, [key]: value } as User);
  }

  commit() {
    const u = this.draft();
    if (u) this.save.emit(u);
  }
} 