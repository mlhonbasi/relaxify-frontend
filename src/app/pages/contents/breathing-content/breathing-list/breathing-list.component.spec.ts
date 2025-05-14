import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreathingListComponent } from './breathing-list.component';

describe('BreathingListComponent', () => {
  let component: BreathingListComponent;
  let fixture: ComponentFixture<BreathingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreathingListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreathingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
