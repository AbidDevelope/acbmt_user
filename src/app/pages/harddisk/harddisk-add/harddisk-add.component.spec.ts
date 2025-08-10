import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HarddiskAddComponent } from './harddisk-add.component';

describe('HarddiskAddComponent', () => {
  let component: HarddiskAddComponent;
  let fixture: ComponentFixture<HarddiskAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HarddiskAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HarddiskAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
