import {Inject, Injectable} from '@angular/core';
import {ClientMethod, SignalrService} from "./signalr.service";
import {BehaviorSubject, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MobileSignalrService extends SignalrService implements IMobileSignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + "hub/mobile");
    this.initiateConnection();
  }

  private waitingMarkUpdate: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public readonly waitingMarkUpdate$ = this.waitingMarkUpdate.asObservable();


  protected clientMethods: ClientMethod[] = [
    {
      name: "WaitingMarkUpdate",
      method: (id: string) => {
        this.waitingMarkUpdate.next(id);
      }
    },
  ];
}

export interface IMobileSignalrService {
  readonly waitingMarkUpdate$: Observable<string>;
}
