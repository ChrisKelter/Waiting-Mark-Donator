import {TestBed} from '@angular/core/testing';

import {TvSignalrService} from './tv-signalr.service';

describe('TvSignalrService', () => {
  let service: TvSignalrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TvSignalrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
