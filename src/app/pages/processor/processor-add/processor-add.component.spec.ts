import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessorAddComponent } from './processor-add.component';

describe('ProcessorAddComponent', () => {
  let component: ProcessorAddComponent;
  let fixture: ComponentFixture<ProcessorAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessorAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessorAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
