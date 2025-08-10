import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhysicalServerAddComponent } from './physical-server-add.component';

describe('PhysicalServerAddComponent', () => {
  let component: PhysicalServerAddComponent;
  let fixture: ComponentFixture<PhysicalServerAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhysicalServerAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhysicalServerAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
