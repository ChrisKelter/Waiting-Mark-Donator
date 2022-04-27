import {TestBed} from '@angular/core/testing';

import {DonatorService} from './donator.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";
import {DonatorSignalrService} from "./signalr/donator-signalr.service";
import {MockDonatorSignalrService} from "../spec/mocks/donator-signalr.service";

describe('DonatorService', () => {
  let service: DonatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: ApiService, useClass: MockApiService},
        {provide: DonatorSignalrService, useClass: MockDonatorSignalrService},
      ]
    });
    service = TestBed.inject(DonatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
