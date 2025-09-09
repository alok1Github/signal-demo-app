import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-old-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './old-counter.component.html',
  styleUrl: './old-counter.component.scss'
})
export class OldCounterComponent implements OnInit, OnChanges {
  @Input() initialValue = 0;
  
  inputValue = '';
  doubledValue = 0;
  previousValue = '';
  count = 0;

  ngOnInit() {
    this.count = this.initialValue;
    console.log('🔄 Old Way - Component initialized with:', this.initialValue);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['initialValue']) {
      console.log('🔄 Old Way - Input changed from', changes['initialValue'].previousValue, 'to', changes['initialValue'].currentValue);
      this.count = this.initialValue;
    }
  }

  onInputChange(event: any) {
    this.previousValue = this.inputValue;
    this.inputValue = event.target.value;
    this.doubledValue = Number(this.inputValue) * 2;
  }

  increment() {
    this.count++;
  }
} 