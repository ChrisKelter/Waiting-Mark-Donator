import {Inject, Injectable} from '@angular/core';
import {Observable, Subject} from "rxjs";
import {ClientMethod, SignalrService} from "./signalr.service";

@Injectable({
  providedIn: 'root'
})
export class TvSignalrService extends SignalrService implements ITvSignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'hub/tv');
    this.initiateConnection();
  }

  private activeQueueUpdate: Subject<void> = new Subject<void>();
  private waitingQueueUpdate: Subject<void> = new Subject<void>();

  public readonly activeQueueUpdate$ = this.activeQueueUpdate.asObservable();
  public readonly waitingQueueUpdate$ = this.waitingQueueUpdate.asObservable();

  protected clientMethods: ClientMethod[] = [{
    name: "UpdateActiveQueue",
    method: () => this.activeQueueUpdate.next()
  }, {
    name: "UpdateWaitingQueue",
    method: () => this.waitingQueueUpdate.next()
  }];
}

export interface ITvSignalrService {
  readonly activeQueueUpdate$: Observable<void>;
  readonly waitingQueueUpdate$: Observable<void>;
}
