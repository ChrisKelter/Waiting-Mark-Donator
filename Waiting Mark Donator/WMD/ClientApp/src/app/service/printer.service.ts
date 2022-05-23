import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {PrinterConfiguration} from "../dto/printerConfiguration";
import {PrintRequest} from "../dto/printRequest";

const USE_CUPS_KEY = 'use_cups';
const PRINTER_HOST_KEY = 'printer_host';


@Injectable({
  providedIn: 'root'
})
export class PrinterService {

  constructor(private http: HttpClient) {
  }

  loadConfiguration(): PrinterConfiguration {
    return new PrinterConfiguration(
      localStorage.getItem(USE_CUPS_KEY) == 'true' ?? true,
      localStorage.getItem(PRINTER_HOST_KEY) ?? 'localhost:5000');
  }

  saveConfiguration(configuration: PrinterConfiguration) {
    localStorage.setItem(USE_CUPS_KEY, configuration.useCups ? 'true' : 'false');
    localStorage.setItem(PRINTER_HOST_KEY, configuration.host);
  }

  print(printData: PrintRequest): Observable<Object> {
    const configuration = this.loadConfiguration();
    const endpoint = configuration.useCups ? 'printCups' : 'print'
    const url = `${configuration.host}/${endpoint}`;
    return this.http.post(url, printData);
  }
}
