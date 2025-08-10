import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessorFamilyAddComponent } from './processor-family-add.component';

describe('ProcessorFamilyAddComponent', () => {
  let component: ProcessorFamilyAddComponent;
  let fixture: ComponentFixture<ProcessorFamilyAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessorFamilyAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessorFamilyAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
