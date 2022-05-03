import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {IMobileSignalrService} from "../../service/signalr/mobile-signalr.service";

@Injectable({
  providedIn: 'root'
})
export class MockMobileSignalrService implements IMobileSignalrService {
  waitingMarkUpdate$: Observable<string> = new Observable<string>();

}
