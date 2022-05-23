import {TestBed} from '@angular/core/testing';

import {PrinterService} from './printer.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('PrinterServiceService', () => {
  let service: PrinterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(PrinterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
