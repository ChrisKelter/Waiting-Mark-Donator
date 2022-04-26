import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {Observable} from "rxjs";
import {WaitingQueue} from "../dto/waitingQueue";
import {ActiveQueue} from "../dto/activeQueue";
import {map, mergeAll} from "rxjs/operators";
import {TvSignalrService} from "./signalr/tv-signalr.service";


@Injectable({
  providedIn: 'root'
})
export class TvService extends AbstractApiService {

  constructor(private apiService: ApiService, private signalRService: TvSignalrService) {
    super("/tv");
  }

  public getWaitingQueue(): Observable<Array<WaitingQueue>> {
    return this.signalRService.waitingQueueUpdate$.pipe(
      map(() => this.loadWaitingQueue()),
      mergeAll()
    )
  }

  public getActiveQueue(): Observable<ActiveQueue[]> {
    return this.signalRService.activeQueueUpdate$.pipe(
      map(() => this.loadActiveQueue()),
      mergeAll()
    )
  }

  public loadWaitingQueue(): Observable<Array<WaitingQueue>> {
    return this.apiService.get<Array<WaitingQueue>>(this.endpoint("/waiting-queue"))
      .pipe(map(res => {
        return res.map(a => new WaitingQueue(a.waitingNumber, a.waitingTime))
          .sort((a, b) => a.waitingTimeDate.getTime() - b.waitingTimeDate.getTime())
      }));
  }

  public loadActiveQueue(): Observable<ActiveQueue[]> {
    return this.apiService.get<ActiveQueue[]>(this.endpoint("/active-queue"))
      .pipe(map(res => {
        return res.map(a => new ActiveQueue(a.waitingNumber, a.assignment))
          .sort((a, b) => a.waitingNumber.localeCompare(b.waitingNumber))
      }))
  }


  public timespanFromNow(t1: Date): string {
    if (t1) {
      return this.timespan(t1, new Date());
    }
    return '';
  }

  public timespan(t1: Date, t2: Date): string {
    var dif = t1.getTime() - t2.getTime();
    if (dif < 0) {
      return '0 min'
    }

    let seconds = Math.floor(dif / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    return minutes + ' min';
  }
}
