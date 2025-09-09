import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OnPushChangeDetectionComponent } from './onpush-change-detection.component';

describe('OnPushChangeDetectionComponent', () => {
  let component: OnPushChangeDetectionComponent;
  let fixture: ComponentFixture<OnPushChangeDetectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnPushChangeDetectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnPushChangeDetectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


}); 