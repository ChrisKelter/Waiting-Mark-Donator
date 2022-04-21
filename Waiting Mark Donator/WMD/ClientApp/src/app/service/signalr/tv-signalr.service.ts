import {Inject, Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {ActiveQueue} from "../../dto/activeQueue";
import {WaitingQueue} from "../../dto/waitingQueue";
import {ClientMethod, SignalrService} from "./signalr.service";

@Injectable({
  providedIn: 'root'
})
export class TvSignalrService extends SignalrService {

  constructor(@Inject('BASE_URL') baseUrl: string) {
    super(baseUrl + 'hub/tv');
  }

  private hubActiveQueue: BehaviorSubject<Array<ActiveQueue>> = new BehaviorSubject<ActiveQueue[]>([]);
  private hubWaitingQueue: BehaviorSubject<Array<WaitingQueue>> = new BehaviorSubject<WaitingQueue[]>([]);

  public hubActiveQueue$ = this.hubActiveQueue.asObservable();
  public hubWaitingQueue$ = this.hubWaitingQueue.asObservable();

  protected clientMethods: ClientMethod[] = [{
    name: "DisplayActiveQueue",
    method: (message: ActiveQueue[]) => this.hubActiveQueue.next(message)
  }, {
    name: "DisplayWaitingQueue",
    method: (message: WaitingQueue[]) => this.hubWaitingQueue.next(message)
  }];
}
