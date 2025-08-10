import { TestBed } from '@angular/core/testing';

import { ProcessorFamilyService } from './processor-family.service';

describe('ProcessorFamilyService', () => {
  let service: ProcessorFamilyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProcessorFamilyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
