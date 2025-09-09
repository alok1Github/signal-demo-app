import { Component, inject, OnInit, OnDestroy, AfterViewChecked, signal, NgZone, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildOneComponent } from './child-one.component';
import { ChildTwoComponent } from './child-two.component';
import { DataService, Member } from './data.service';


@Component({
  selector: 'app-default-change-detection',
  standalone: true,
  imports: [CommonModule, ChildOneComponent, ChildTwoComponent],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './default-change-detection.component.html',
  styleUrl: './default-change-detection.component.scss'
})
export class DefaultChangeDetectionComponent implements OnInit, OnDestroy, AfterViewChecked {
  counter = 0;
  tick = 0;

  inputData = 'Hello from Parent!';
  extraData = '';
  
  renderTick = 0;
  private tickIntervalId: any;
  private outsideIntervalId: any;
  private onScroll = () => {};
  private onResize = () => {};
  private onMouseMove = () => {};


  ngOnInit() {
  this.tickIntervalId = setInterval(() => {
       this.tick += 1;
      },1000); 

    //  this.outsideIntervalId = this.zone.runOutsideAngular(() => setInterval(() => {
    //    this.tick += 1;
    //  }, 1000));

    this.onScroll = () => {};
    this.onResize = () => {};
    this.onMouseMove = () => {};
 /*    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('mousemove', this.onMouseMove, { passive: true }); */
  }

  incrementCounter() {
    this.counter += 1;
  }
  
  ngAfterViewChecked(): void {
    this.renderTick++;
  }

  CalcaulateValue() {
    console.log('CalcaulateValue from parent');
  }

  updateInputData(newData: string) { this.inputData = newData; }
  updateExtraData(newData: string) { this.extraData = newData; }

  ngOnDestroy(): void {
    if (this.tickIntervalId) {
      clearInterval(this.tickIntervalId);
    }
    if (this.outsideIntervalId) {
      clearInterval(this.outsideIntervalId);
    }

    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
  }
}