import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatingSystemTypeAddComponent } from './operating-system-type-add.component';

describe('OperatingSystemTypeAddComponent', () => {
  let component: OperatingSystemTypeAddComponent;
  let fixture: ComponentFixture<OperatingSystemTypeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatingSystemTypeAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperatingSystemTypeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
