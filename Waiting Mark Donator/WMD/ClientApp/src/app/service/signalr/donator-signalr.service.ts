import {Inject, Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {ClientMethod, SignalrService} from "./signalr.service";

@Injectable({
  providedIn: 'root'
})
export class DonatorSignalrService extends SignalrService implements IDonatorSignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'hub/donator');
    this.initiateConnection();
  }

  private hubScanned: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public readonly hubScanned$ = this.hubScanned.asObservable();

  protected clientMethods: ClientMethod[] = [
    {
      name: 'Scanned',
      method: (id: string) => this.hubScanned.next(id)
    }
  ];
}

export interface IDonatorSignalrService {
  readonly hubScanned$: Observable<string>;
}
