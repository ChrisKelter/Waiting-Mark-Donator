import {TestBed} from '@angular/core/testing';

import {TvService} from './tv.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";
import {HttpClientTestingModule, HttpTestingController} from "@angular/common/http/testing";
import {HttpClient} from "@angular/common/http";
import {TvSignalrService} from "./signalr/tv-signalr.service";
import {MockTvSignalrService} from "../spec/mocks/tv-signalr.service";

describe('TvService', () => {
  let service: TvService;
  let httpMock: HttpTestingController;
  let httpClient: HttpClient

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
    httpMock = TestBed.inject(HttpTestingController);
    httpClient = TestBed.inject(HttpClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
