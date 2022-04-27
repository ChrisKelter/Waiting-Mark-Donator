import {Inject, Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {ClientMethod, SignalrService} from "./signalr.service";

@Injectable({
  providedIn: 'root'
})
export class DonatorSignalrService extends SignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'hub/donator');
    this.initiateConnection();
  }

  private hubScanned: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public hubScanned$ = this.hubScanned.asObservable();

  protected clientMethods: ClientMethod[] = [
    {
      name: 'Scanned',
      method: (id: string) => this.hubScanned.next(id)
    }
  ];
}
