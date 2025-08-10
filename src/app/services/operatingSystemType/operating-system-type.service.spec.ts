import { TestBed } from '@angular/core/testing';

import { OperatingSystemTypeService } from './operating-system-type.service';

describe('OperatingSystemTypeService', () => {
  let service: OperatingSystemTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OperatingSystemTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
