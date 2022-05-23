import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {HttpParams} from "@angular/common/http";
import {StatusUpdate} from "../dto/statusUpdate";
import {Observable} from "rxjs";
import {MobileSignalrService} from "./signalr/mobile-signalr.service";
import {map, mergeAll} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})

export class MobileService extends AbstractApiService {
  constructor(private apiService: ApiService, private signalrService: MobileSignalrService) {
    super("/mobile");
  }

  get waitingMarkUpdate$() {
    return this.signalrService.waitingMarkUpdate$
  };


  public load(id: string): Observable<StatusUpdate> {
    let params = new HttpParams().set("id", id);
    return this.apiService.get<StatusUpdate>(this.endpoint(), params).pipe(
      map((statusUpdate) => new StatusUpdate(statusUpdate))
    );
  }

  public scanned(id: string) {
    return this.apiService.post(this.endpoint(`/scanned/${id}`), {});
  }

  public joinGroup(id: string) {
    return this.signalrService.connectionId$.pipe(
      map((connectionId: string) => this.apiService.post(this.endpoint(`/join-group/${id}/${connectionId}`), {})),
      mergeAll()
    );
  }

}
