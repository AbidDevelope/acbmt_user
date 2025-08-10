import { TestBed } from '@angular/core/testing';

import { DomainRegistrarService } from './domain-registrar.service';

describe('DomainRegistrarService', () => {
  let service: DomainRegistrarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DomainRegistrarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
