import { Component, signal, computed, viewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent2-signal',
  standalone: true,
  imports: [CommonModule, ChildComponent],
  templateUrl: './parent2-signal.component.html',
  styleUrls: ['./parent2-signal.component.scss']
})
export class Parent2SignalComponent {
  childComponent = viewChild(ChildComponent);
  showChild = signal(false);
  
  // Use computed signals that automatically react to child changes
  childUsers = computed(() => {
    const child = this.childComponent();
    if (child) {
      // Access the child's signals directly to ensure reactivity
      const users = child.users();
      return users;
    }
    return [];
  });
  
  childUsersLoading = computed(() => {
    const child = this.childComponent();
    if (child) {
      // Access the child's signals directly to ensure reactivity
      return child.usersLoading();
    }
    return false;
  });


  effect = effect(() => {
    const child = this.childComponent();
    console.log('Signal effect - child available:', child);
    if (child) {
      console.log('Signal effect - child users:', child.users());
      console.log('Signal effect - child loading:', child.usersLoading());
    }
  });
  

    // Toggle function using signals
    toggleChild() {
      this.showChild.update(show => !show);
      // With signals, the child reference automatically updates when DOM changes
      console.log('Child available?', this.childComponent()); // Will be correct!
    }
  
} 