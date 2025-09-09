import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZonelessChangeDetectionComponent } from './zoneless-change-detection.component';

describe('ZonelessChangeDetectionComponent', () => {
  let component: ZonelessChangeDetectionComponent;
  let fixture: ComponentFixture<ZonelessChangeDetectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZonelessChangeDetectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZonelessChangeDetectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
}); 