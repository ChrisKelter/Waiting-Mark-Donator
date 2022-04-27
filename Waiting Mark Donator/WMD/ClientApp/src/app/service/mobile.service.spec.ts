import {TestBed} from '@angular/core/testing';

import {MobileService} from './mobile.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";
import {MobileSignalrService} from "./signalr/mobile-signalr.service";
import {MockMobileSignalrService} from "../spec/mocks/mobile-signalr.service";

describe('MobileService', () => {
  let service: MobileService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: ApiService, useClass: MockApiService},
        {provide: MobileSignalrService, useClass: MockMobileSignalrService},
      ]
    });
    service = TestBed.inject(MobileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
