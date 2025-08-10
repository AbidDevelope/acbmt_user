import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhysicalServerComponent } from './physical-server.component';

describe('PhysicalServerComponent', () => {
  let component: PhysicalServerComponent;
  let fixture: ComponentFixture<PhysicalServerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhysicalServerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhysicalServerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
