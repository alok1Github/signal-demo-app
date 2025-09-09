import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, Injector, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, interval, tap, map, combineLatest, debounceTime } from 'rxjs';

@Component({
  selector: 'app-signal-feature',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './signal-feature.component.html',
  styleUrl: './signal-feature.component.scss'
})
export class SignalFeatureComponent { 
  readonly firstName = signal('Ada');
  readonly firstName2 = 'Ada';  
  readonly lastName = signal('Lovelace');  
  readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  // Observable
  readonly firstNameSubject = new BehaviorSubject('Ada');
  readonly lastNameSubject = new BehaviorSubject('Lovelace');

  readonly fullName$ = combineLatest([this.firstNameSubject, this.lastNameSubject]).pipe(
    map(([firstName, lastName]) =>
    ({
      firstName: firstName,
      lastName: lastName,
      fullName: `${firstName} ${lastName}`
    }) ),
  //  tap(v => console.log('fullName$', v))
  );


  destroyRef = inject(DestroyRef);
  injector = inject(Injector);

  // 1. Inject function use case. and destory ref. and unsubscibe importance
  // 2. Method call from template and getter
  // 3. Effect with injector and destroy ref
  // 4. inside effect change signal might cause infinite loop
  // 5. effect accumulate the changes and trigger the change detection (as he run sync else in async no problem)
  // 6. problm with observable and how it works.
  // 7. can not edit siganl inside effect (you can)

  constructor() {
    // Signal in effect and accumulate the changes
    const count = signal(0);
    effect(() => console.log('Signal :', count()));   
    count.set(1);
    count.set(2);    
 

    // Signal not in effect
    console.log('Signal not in effect :', this.firstName());
    effect(() => console.log('Signal inside effect :', this.firstName()));

   // subscribe issue
    const sub = interval(1000).subscribe(console.log);
    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }



  updateFirst(v: string) {
    // Observable
    this.firstNameSubject.next(v);
    this.firstName.set(v);
  }
  updateLast(v: string) { this.lastName.set(v); }



  ngOnInit(): void {

    const number$ = new BehaviorSubject(0);
    number$.subscribe(v => console.log('Observable :', v));
    number$.next(1);
    number$.next(2);
    
       effect(() => {
         // console.log('fullName :',this.fullName());
         console.log('firstName :',this.firstName());
      
        },{
            injector: this.injector
        }); 

/*     effect(() => {
          console.log('fullName :',this.fullName());
        } );   
  */

  }
} 