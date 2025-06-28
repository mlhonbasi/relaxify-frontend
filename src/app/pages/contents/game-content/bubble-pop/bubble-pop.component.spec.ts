import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BubblePopComponent } from './bubble-pop.component';

describe('BubblePopComponent', () => {
  let component: BubblePopComponent;
  let fixture: ComponentFixture<BubblePopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BubblePopComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BubblePopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
