import {Injectable} from '@angular/core';
import {AbstractApiService, ApiService} from "./api.service";
import {HttpHeaders, HttpParams} from "@angular/common/http";
import {TokenResponse} from "../dto/tokenResponse";
import {map} from "rxjs/operators";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AuthService extends AbstractApiService {

  constructor(private apiService: ApiService) {
    super("/auth");
  }

  public token(subject: string, password: string): Observable<void> {
    return this.apiService.post<TokenResponse>(this.endpoint("/token"), {subject, password}).pipe(
      map(value => {
        this.apiService.setToken(value.token);
        return;
      }));
  }

  public isAuthenticated(): boolean {
    return this.apiService.isAuthenticated();
  }

  public authHeader(): HttpHeaders {
    return this.apiService.authHeader();
  }

  logout() {
    this.apiService.setToken(null);
  }
}

export class CancelService extends AbstractApiService {

  constructor(private apiService: ApiService) {
    super("/cancel");
  }

  public cancel(cancelNumber: string) {
    let params = new HttpParams().set("cancelNumber", cancelNumber);
    return this.apiService.delete(this.endpoint(), params);
  }
}
