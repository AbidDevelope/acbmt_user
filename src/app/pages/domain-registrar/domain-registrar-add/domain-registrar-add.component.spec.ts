import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainRegistrarAddComponent } from './domain-registrar-add.component';

describe('DomainRegistrarAddComponent', () => {
  let component: DomainRegistrarAddComponent;
  let fixture: ComponentFixture<DomainRegistrarAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DomainRegistrarAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DomainRegistrarAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
