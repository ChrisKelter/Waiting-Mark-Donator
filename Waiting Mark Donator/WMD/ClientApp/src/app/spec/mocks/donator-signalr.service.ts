import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {IDonatorSignalrService} from "../../service/signalr/donator-signalr.service";

@Injectable({
  providedIn: 'root'
})
export class MockDonatorSignalrService implements IDonatorSignalrService {
  readonly hubScanned$: Observable<string> = new Observable<string>();
}
