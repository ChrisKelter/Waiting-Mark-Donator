import {TestBed} from '@angular/core/testing';

import {TvService} from './tv.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {TvSignalrService} from "./signalr/tv-signalr.service";
import {MockTvSignalrService} from "../spec/mocks/tv-signalr.service";

describe('TvService', () => {
  let service: TvService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ApiService,
        {provide: ApiService, useClass: MockApiService},
        {provide: TvSignalrService, useClass: MockTvSignalrService},
      ]
    });
    service = TestBed.inject(TvService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
