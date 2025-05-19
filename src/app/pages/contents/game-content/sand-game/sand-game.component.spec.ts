import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SandGameComponent } from './sand-game.component';

describe('SandGameComponent', () => {
  let component: SandGameComponent;
  let fixture: ComponentFixture<SandGameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SandGameComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SandGameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
