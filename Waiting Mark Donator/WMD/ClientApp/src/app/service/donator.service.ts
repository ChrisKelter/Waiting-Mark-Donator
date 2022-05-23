import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {DonatorSignalrService} from "./signalr/donator-signalr.service";
import {Observable} from "rxjs";
import {Category} from "../dto/category";
import {StatusUpdate} from "../dto/statusUpdate";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class DonatorService extends AbstractApiService {

  constructor(private apiService: ApiService, private signalrService: DonatorSignalrService) {
    super('/donator');
  }

  get hubScanned$() {
    return this.signalrService.hubScanned$
  };

  public loadCategories(): Observable<Category[]> {
    return this.apiService.get<Category[]>(this.endpoint("/categories")).pipe(
      map((categories) => categories.map((category) => {
        return new Category(category);
      }))
    );
  }

  public selectCategory(categoryId: number): Observable<StatusUpdate> {
    return this.apiService.get<StatusUpdate>(this.endpoint("/categories/" + categoryId + "/select")).pipe(
      map((statusUpdate) => new StatusUpdate(statusUpdate))
    )
  }
}
