import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable, of} from "rxjs";
import {PrinterConfiguration} from "../dto/printerConfiguration";
import {PrintRequest} from "../dto/printRequest";
import {catchError, map} from "rxjs/operators";
import {AuthService} from "./auth.service";
import {ErrorMessage} from '../dto/errorMessage';
import {AbstractApiService, ApiService} from './api.service';

const IS_THERMAL_KEY = 'printer_thermal';
const PRINTER_HOST_KEY = 'printer_host';


@Injectable({
  providedIn: 'root'
})
export class PrinterService extends AbstractApiService {


  constructor(private apiService: ApiService, private http: HttpClient, private authService: AuthService) {
    super("/printer");
  }


  loadConfiguration(): PrinterConfiguration {
    return new PrinterConfiguration(
      localStorage.getItem(IS_THERMAL_KEY) == 'true' ?? true,
      localStorage.getItem(PRINTER_HOST_KEY) ?? 'http://localhost:5000');
  }

  saveConfiguration(configuration: PrinterConfiguration) {
    localStorage.setItem(IS_THERMAL_KEY, configuration.isThermal ? 'true' : 'false');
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
        let errorMessage = ErrorMessages.get(err.status) ?? ErrorMessages.get(null)!;
        this.notifyError(err.status, errorMessage);
        throw new Error(errorMessage);
      }),
    );
  }

  checkConnection(): Observable<boolean> {
    return this.http.get<boolean>(this.loadConfiguration().host).pipe(
      map(() => true),
      catchError((err) => {
          return of(err?.status == 200);
        }
      ));
  }

  private notifyError(status: number, errorMes: string) {
    const configuration = this.loadConfiguration();

    const request: ErrorMessage = {
      errorMessage: status + " - " + errorMes,
      isThermal: configuration.isThermal,
      host: configuration.host
    }

    this.apiService.post<void>(this.endpoint("/error"), request).subscribe();
  }
}

const ErrorMessages = new Map<number | null, string>([
  [0, 'PRINTER_CONNECTION_REFUSED'],
  [520, 'PAPER_EMPTY'],
  [521, 'PRINTER_OFFLINE'],
  [522, 'PRINTER_NOT_FOUND'],
  [null, 'PRINTER_UNKNOWN_ERROR']
]);
