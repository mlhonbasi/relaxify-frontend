import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeditationEditComponent } from './meditation-edit.component';

describe('MeditationEditComponent', () => {
  let component: MeditationEditComponent;
  let fixture: ComponentFixture<MeditationEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeditationEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeditationEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
