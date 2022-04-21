import {Inject, Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {ActiveQueue} from "../../dto/activeQueue";
import {WaitingQueue} from "../../dto/waitingQueue";
import {SignalrService} from "./signalr.service";

@Injectable({
  providedIn: 'root'
})
export class TvSignalrService extends SignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'tvhub');
  }

  private hubActiveQueue: BehaviorSubject<Array<ActiveQueue>> = new BehaviorSubject<ActiveQueue[]>([]);
  private hubWaitingQueue: BehaviorSubject<Array<WaitingQueue>> = new BehaviorSubject<WaitingQueue[]>([]);

  public hubActiveQueue$ = this.hubActiveQueue.asObservable();
  public hubWaitingQueue$ = this.hubWaitingQueue.asObservable();

  protected clientMethods = [{
    methodName: "DisplayActiveQueue",
    method: (message: ActiveQueue[]) => this.hubActiveQueue.next(message)
  }, {
    methodName: "DisplayWaitingQueue",
    method: (message: WaitingQueue[]) => this.hubWaitingQueue.next(message)
  }];
}
