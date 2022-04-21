import {TestBed} from '@angular/core/testing';

import {DonatorService} from './donator.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";

describe('DonatorService', () => {
  let service: DonatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    });
    service = TestBed.inject(DonatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
