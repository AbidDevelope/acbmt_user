import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HarddiskTypeComponent } from './harddisk-type.component';

describe('HarddiskTypeComponent', () => {
  let component: HarddiskTypeComponent;
  let fixture: ComponentFixture<HarddiskTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HarddiskTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HarddiskTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
