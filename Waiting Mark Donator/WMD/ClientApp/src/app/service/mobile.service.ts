import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {HttpParams} from "@angular/common/http";
import {StatusUpdate} from "../dto/statusUpdate";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MobileService extends AbstractApiService {

  constructor(private apiService: ApiService) {
    super("/mobile");
  }

  public load(id: string): Observable<StatusUpdate> {
    let params = new HttpParams().set("id", id);
    return this.apiService.get<StatusUpdate>(this.endpoint(), params);
  }

  public loadCategories(): Observable<string[]> {
    return this.apiService.get<string[]>(this.endpoint("/categories"));
  }

  cancel(cancelNumber: string) {
    let params = new HttpParams().set("cancelNumber", cancelNumber);
    return this.apiService.delete(this.endpoint("/cancel"), params);
  }
}
