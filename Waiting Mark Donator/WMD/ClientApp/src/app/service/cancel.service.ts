import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {HttpParams} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class CancelService extends AbstractApiService {

  constructor(private apiService: ApiService) {
    super("/cancel");
  }

  public cancel(cancelNumber: string) {
    let params = new HttpParams()
      .set("cancelNumber", cancelNumber);
    return this.apiService.delete(this.endpoint(), params);
  }

  public cancelMobile(cancelNumber: string, id: string) {
    let params = new HttpParams()
      .set("cancelNumber", cancelNumber)
      .set("id", id);
    return this.apiService.delete(this.endpoint("/mobile"), params);
  }
}
