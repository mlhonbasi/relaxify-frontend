import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackModalTsComponent } from './feedback-modal.component';

describe('FeedbackModalTsComponent', () => {
  let component: FeedbackModalTsComponent;
  let fixture: ComponentFixture<FeedbackModalTsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackModalTsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeedbackModalTsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
