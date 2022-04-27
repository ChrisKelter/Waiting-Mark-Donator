import {Injectable} from '@angular/core';
import {ITvSignalrService} from "../../service/signalr/tv-signalr.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MockTvSignalrService implements ITvSignalrService {
  readonly activeQueueUpdate$: Observable<void> = new Observable<void>();
  readonly waitingQueueUpdate$: Observable<void> = new Observable<void>();

}
