import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StressPredictionCardComponent } from './stress-prediction-card.component';

describe('StressPredictionCardComponent', () => {
  let component: StressPredictionCardComponent;
  let fixture: ComponentFixture<StressPredictionCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StressPredictionCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StressPredictionCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
