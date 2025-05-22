import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StressReportComponent } from './stress-report.component';

describe('StressReportComponent', () => {
  let component: StressReportComponent;
  let fixture: ComponentFixture<StressReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StressReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StressReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
