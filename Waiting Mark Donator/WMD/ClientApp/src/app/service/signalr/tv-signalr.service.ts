import {Inject, Injectable} from '@angular/core';
import {Subject} from "rxjs";
import {ClientMethod, SignalrService} from "./signalr.service";

@Injectable({
  providedIn: 'root'
})
export class TvSignalrService extends SignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'hub/tv');
    this.initiateConnection();
  }

  private activeQueueUpdate: Subject<void> = new Subject<void>();
  private waitingQueueUpdate: Subject<void> = new Subject<void>();

  public activeQueueUpdate$ = this.activeQueueUpdate.asObservable();
  public waitingQueueUpdate$ = this.waitingQueueUpdate.asObservable();

  protected clientMethods: ClientMethod[] = [{
    name: "UpdateActiveQueue",
    method: () => this.activeQueueUpdate.next()
  }, {
    name: "UpdateWaitingQueue",
    method: () => this.waitingQueueUpdate.next()
  }];
}
