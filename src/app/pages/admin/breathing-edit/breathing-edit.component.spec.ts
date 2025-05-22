import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreathingEditComponent } from './breathing-edit.component';

describe('BreathingEditComponent', () => {
  let component: BreathingEditComponent;
  let fixture: ComponentFixture<BreathingEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreathingEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreathingEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
