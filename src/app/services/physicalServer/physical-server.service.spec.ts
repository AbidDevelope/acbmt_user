import { TestBed } from '@angular/core/testing';

import { PhysicalServerService } from './physical-server.service';

describe('PhysicalServerService', () => {
  let service: PhysicalServerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhysicalServerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
