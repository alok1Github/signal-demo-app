import { Component, ViewChild, AfterViewInit, ChangeDetectorRef, viewChild, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent1-traditional',
  standalone: true,
  imports: [CommonModule, ChildComponent],
  templateUrl: './parent1-traditional.component.html',
  styleUrls: ['./parent1-traditional.component.scss']
})
export class Parent1TraditionalComponent implements AfterViewInit {

  @ViewChild(ChildComponent) childComponent!: ChildComponent;

  childUsers: any[] = [];
  childUsersLoading = false;
  showChild = false;

  toggleChild() {
    this.showChild = !this.showChild; // Now child appears in DOM
    this.cdr.detectChanges();
    // Even though the view changed, childComponent still points to the old reference
    console.log('Child available?', this.childComponent); // Still undefined!
    // The child is rendered and visible, but @ViewChild can't see it
  }
  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    console.log('Parent1TraditionalComponent ngOnInit', this.childComponent);
  }

  ngAfterViewInit() {
      // At this point: childComponent = undefined (child not in DOM yet)
    console.log('Parent1TraditionalComponent ngAfterViewInit', this.childComponent);
    this.updateFromChild();
  }

  updateFromChild() {
    if (this.childComponent) {
      this.childUsers = this.childComponent.getUsers();
      this.childUsersLoading = this.childComponent.isUsersLoading();
    }
  }
} 