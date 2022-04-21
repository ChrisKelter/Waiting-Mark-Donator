import {Inject, Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {SignalrService} from "./signalr.service";

// TODO: refactor and combine common code of signal services into abstract signal service

@Injectable({
  providedIn: 'root'
})
export class DonatorSignalrService extends SignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'donatorhub');
  }

  private hubScanned: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public hubScanned$ = this.hubScanned.asObservable();

  protected clientMethods = [
    {
      methodName: 'Scanned',
      method: (id: string) => this.hubScanned.next(id)
    }
  ];
}
