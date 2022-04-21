import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {HttpParams} from "@angular/common/http";
import {StatusUpdate} from "../dto/statusUpdate";
import {Observable} from "rxjs";
import {Category} from '../dto/category';
import {DonatorSignalrService} from "./signalr/donator-signalr.service";

@Injectable({
  providedIn: 'root'
})

//TODO: refactor split into mobile and donatorservices

export class MobileService extends AbstractApiService {
  get hubScanned$() {
    return this.dss.hubScanned$
  };

  constructor(private apiService: ApiService, private dss: DonatorSignalrService) {
    super("/mobile");
  }

  public load(id: string): Observable<StatusUpdate> {
    let params = new HttpParams().set("id", id);
    return this.apiService.get<StatusUpdate>(this.endpoint(), params);
  }

  public loadCategories(): Observable<Category[]> {
    return this.apiService.get<Category[]>(this.endpoint("/categories"));
  }

  public selectCategory(categoryId: number): Observable<StatusUpdate> {
    return this.apiService.get<StatusUpdate>(this.endpoint("/categories/" + categoryId + "/select"));
  }


  cancel(cancelNumber: string) {
    let params = new HttpParams().set("cancelNumber", cancelNumber);
    return this.apiService.delete(this.endpoint("/cancel"), params);
  }

  scanned(id: string) {
    return this.apiService.post(this.endpoint(`/scanned/${id}`), {});
  }
}
