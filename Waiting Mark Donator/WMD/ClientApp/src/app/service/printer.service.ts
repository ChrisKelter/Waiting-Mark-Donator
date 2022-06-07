import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable, of} from "rxjs";
import {PrinterConfiguration} from "../dto/printerConfiguration";
import {PrintRequest} from "../dto/printRequest";
import {catchError} from "rxjs/operators";
import {AuthService} from "./auth.service";

const USE_CUPS_KEY = 'use_cups';
const PRINTER_HOST_KEY = 'printer_host';


@Injectable({
  providedIn: 'root'
})
export class PrinterService {


  constructor(private http: HttpClient, private authService: AuthService) {
  }


  loadConfiguration(): PrinterConfiguration {
    return new PrinterConfiguration(
      localStorage.getItem(USE_CUPS_KEY) == 'true' ?? true,
      localStorage.getItem(PRINTER_HOST_KEY) ?? 'http://localhost:5000');
  }

  saveConfiguration(configuration: PrinterConfiguration) {
    localStorage.setItem(USE_CUPS_KEY, configuration.isThermal ? 'true' : 'false');
    localStorage.setItem(PRINTER_HOST_KEY, configuration.host);
  }

  print(printData: PrintRequest): Observable<void> {
    const configuration = this.loadConfiguration();
    const endpoint = configuration.isThermal ? 'print' : 'printCups'
    const url = `${configuration.host}/${endpoint}`;
    return this.http.post<void>(url, printData, {headers: this.authService.authHeader()}).pipe(
      catchError((err) => {
        if (err.status == 200) {
          return of(void 0);
        }
        this.notifyError(err.status);
        switch (err.status) {
          case ErrorCode.PAPER_EMPTY:
            throw new Error('PAPER_EMPTY');
          case ErrorCode.PRINTER_OFFLINE:
            throw new Error('PRINTER_OFFLINE');
          case ErrorCode.PRINTER_NOT_FOUND:
            throw new Error('PRINTER_NOT_FOUND');
          default:
            throw new Error('PRINTER_UNKNOWN_ERROR');
        }
      }),
    );
  }

  checkConnection(): Observable<boolean> {
    return this.http.get<boolean>(this.loadConfiguration().host).pipe(
      catchError((err) => {
          return of(err?.status == 200);
        }
      ));
  }

  private notifyError(errorCode: string) {
    console.warn("TODO: notify backend about printer error", errorCode);
    // TODO: notify backend about printer error
    const body = {
      errorCode,
      configuration: this.loadConfiguration()
    }
  }
}

enum ErrorCode {
  PAPER_EMPTY = 520,
  PRINTER_OFFLINE = 521,
  PRINTER_NOT_FOUND = 522,
}
