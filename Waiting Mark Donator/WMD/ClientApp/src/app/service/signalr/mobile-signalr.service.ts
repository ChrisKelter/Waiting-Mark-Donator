import {Inject, Injectable} from '@angular/core';
import {ClientMethod, SignalrService} from "./signalr.service";
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MobileSignalrService extends SignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + "hub/mobile");
    this.initiateConnection();
  }

  private waitingMarkUpdate: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public waitingMarkUpdate$ = this.waitingMarkUpdate.asObservable();


  protected clientMethods: ClientMethod[] = [
    {
      name: "WaitingMarkUpdate",
      method: (id: string) => {
        this.waitingMarkUpdate.next(id);
      }
    },
  ];
}
