import {TestBed} from '@angular/core/testing';

import {CancelService} from './cancel.service';
import {ApiService} from "./api.service";
import {MockApiService} from "../spec/mocks/mock-api.service";

describe('CancelService', () => {
  let service: CancelService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    });
    service = TestBed.inject(CancelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
