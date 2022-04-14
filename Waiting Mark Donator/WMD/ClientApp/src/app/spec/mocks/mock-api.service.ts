import {IApiService} from "../../service/api.service";
import {HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";

export class MockApiService implements IApiService {
  delete(endpoint: string, params: HttpParams | undefined): Observable<any> {
    return new Observable<any>();
  }

  get(endpoint: string, params: HttpParams | undefined): Observable<any> {
    return new Observable<any>();
  }

  post(endpoint: string, body: any, params: HttpParams | undefined): Observable<any> {
    return new Observable<any>();
  }

  put(endpoint: string, params: HttpParams | undefined): Observable<any> {
    return new Observable<any>();
  }

}
