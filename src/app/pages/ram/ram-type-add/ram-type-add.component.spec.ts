import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RamTypeAddComponent } from './ram-type-add.component';

describe('RamTypeAddComponent', () => {
  let component: RamTypeAddComponent;
  let fixture: ComponentFixture<RamTypeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RamTypeAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RamTypeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
