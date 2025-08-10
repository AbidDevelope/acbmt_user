import { TestBed } from '@angular/core/testing';

import { HardDiskTypeService } from './hard-disk-type.service';

describe('HardDiskTypeService', () => {
  let service: HardDiskTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HardDiskTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
