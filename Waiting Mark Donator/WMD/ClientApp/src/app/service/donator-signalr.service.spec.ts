import {TestBed} from '@angular/core/testing';

import {DonatorSignalrService} from './donator-signalr.service';

describe('DonatorSignalrService', () => {
  let service: DonatorSignalrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DonatorSignalrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
