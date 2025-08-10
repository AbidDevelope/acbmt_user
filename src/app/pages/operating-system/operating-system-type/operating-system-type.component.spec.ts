import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatingSystemTypeComponent } from './operating-system-type.component';

describe('OperatingSystemTypeComponent', () => {
  let component: OperatingSystemTypeComponent;
  let fixture: ComponentFixture<OperatingSystemTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatingSystemTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperatingSystemTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
