import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepDurationChartComponent } from './step-duration-chart.component';

describe('StepDurationChartComponent', () => {
  let component: StepDurationChartComponent;
  let fixture: ComponentFixture<StepDurationChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepDurationChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepDurationChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
