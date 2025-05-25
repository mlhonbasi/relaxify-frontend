import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BadgeDetailModalComponent } from './badge-detail-modal.component';

describe('BadgeDetailModalComponent', () => {
  let component: BadgeDetailModalComponent;
  let fixture: ComponentFixture<BadgeDetailModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeDetailModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BadgeDetailModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
