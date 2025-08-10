import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HarddiskTypeAddComponent } from './harddisk-type-add.component';

describe('HarddiskTypeAddComponent', () => {
  let component: HarddiskTypeAddComponent;
  let fixture: ComponentFixture<HarddiskTypeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HarddiskTypeAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HarddiskTypeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
