import { TestBed } from '@angular/core/testing';

import { TvService } from './tv.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";

describe('TvService', () => {
  let service: TvService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    });
    service = TestBed.inject(TvService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
