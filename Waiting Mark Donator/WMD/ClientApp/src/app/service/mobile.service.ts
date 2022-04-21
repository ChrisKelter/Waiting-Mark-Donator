import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {HttpParams} from "@angular/common/http";
import {StatusUpdate} from "../dto/statusUpdate";
import {Observable} from "rxjs";
import {MobileSignalrService} from "./signalr/mobile-signalr.service";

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
    return this.apiService.get<StatusUpdate>(this.endpoint(), params);
  }

  public scanned(id: string) {
    return this.apiService.post(this.endpoint(`/scanned/${id}`), {});
  }
}
