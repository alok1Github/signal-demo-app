import { Component, signal, ChangeDetectionStrategy, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { OnPushChildOneComponent } from './child-one.component';
import { OnPushChildTwoComponent } from './child-two.component';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../default-cd/data.service';


@Component({
  selector: 'app-onpush-change-detection',
  standalone: true,
  imports: [CommonModule, OnPushChildOneComponent, OnPushChildTwoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './onpush-change-detection.component.html',
  styleUrl: './onpush-change-detection.component.scss'
})
export class OnPushChangeDetectionComponent implements OnInit, OnDestroy {
  readonly dataService = inject(DataService);
  readonly cd = inject(ChangeDetectorRef);
  tick = 0;
  counter = 0;  
  private tickIntervalId: any;
  
  private onScroll = () => {};
  private onResize = () => {};
  private onMouseMove = () => {};

  inputData = signal('Hello from Parent!');
  extraData = signal('extraData from Parent');
  tick2 = signal("Test");

  membersSignal = toSignal(this.dataService.getData(), {initialValue:[] });

  ngOnInit() {
    this.tickIntervalId = setInterval(() => {
    this.tick += 1;
   // this.cd.detectChanges();
   },1000);
/*     setInterval(() => {
    this.tick2.set("Same Value");
    console.log("checking value", this.tick2());
    },4000); */

/*     this.onScroll = () => {};
    this.onResize = () => {};
    this.onMouseMove = () => {};
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('mousemove', this.onMouseMove, { passive: true }); */
  }

  
  incrementCounter() {this.counter++; }  
  updateInputData(newData: string) { this.inputData.set(newData);} 
  updateExtraData(newData: string) {  this.extraData.set(newData);} 
 

  ngOnDestroy(): void {
    if (this.tickIntervalId) {
      clearInterval(this.tickIntervalId);
    }   
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
  }
} 