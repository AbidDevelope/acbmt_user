import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainRegistrarComponent } from './domain-registrar.component';

describe('DomainRegistrarComponent', () => {
  let component: DomainRegistrarComponent;
  let fixture: ComponentFixture<DomainRegistrarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DomainRegistrarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DomainRegistrarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
