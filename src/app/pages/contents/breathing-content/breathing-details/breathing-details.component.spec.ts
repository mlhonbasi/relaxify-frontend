import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreathingDetailsComponent } from './breathing-details.component';

describe('BreathingDetailsComponent', () => {
  let component: BreathingDetailsComponent;
  let fixture: ComponentFixture<BreathingDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreathingDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreathingDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
