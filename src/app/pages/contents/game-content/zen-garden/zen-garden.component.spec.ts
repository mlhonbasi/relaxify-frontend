import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZenGardenComponent } from './zen-garden.component';

describe('ZenGardenComponent', () => {
  let component: ZenGardenComponent;
  let fixture: ComponentFixture<ZenGardenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZenGardenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZenGardenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
