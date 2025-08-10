import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatingSystemAddComponent } from './operating-system-add.component';

describe('OperatingSystemAddComponent', () => {
  let component: OperatingSystemAddComponent;
  let fixture: ComponentFixture<OperatingSystemAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatingSystemAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperatingSystemAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
