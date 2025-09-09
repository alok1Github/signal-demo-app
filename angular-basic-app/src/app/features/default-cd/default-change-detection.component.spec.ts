import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefaultChangeDetectionComponent } from './default-change-detection.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('DefaultChangeDetectionComponent', () => {
  let component: DefaultChangeDetectionComponent;
  let fixture: ComponentFixture<DefaultChangeDetectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultChangeDetectionComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DefaultChangeDetectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  }); 

  it('should increment counter', () => {
    const initialCounter = component.counter;
    component.incrementCounter();
    expect(component.counter).toBe(initialCounter + 1);
  });
});
