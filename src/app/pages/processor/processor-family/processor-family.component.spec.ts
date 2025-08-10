import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessorFamilyComponent } from './processor-family.component';

describe('ProcessorFamilyComponent', () => {
  let component: ProcessorFamilyComponent;
  let fixture: ComponentFixture<ProcessorFamilyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessorFamilyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessorFamilyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
