import {TestBed} from '@angular/core/testing';

import {MobileSignalrService} from './mobile-signalr.service';

describe('MobileSignalrService', () => {
  let service: MobileSignalrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MobileSignalrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
