import {Inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ApiService implements IApiService {
  private readonly baseApiUrl: string

  constructor(private http: HttpClient, @Inject('BASE_URL') baseUrl: string) {
    this.baseApiUrl = baseUrl + 'api';
  }

  public get<T>(endpoint: string, params?: HttpParams): Observable<T> {
    if (params) {
      return this.http.get<T>(this.baseApiUrl + endpoint, {params, headers: this.authHeader()});
    }
    return this.http.get<T>(this.baseApiUrl + endpoint, {headers: this.authHeader()});
  }

  public put<T>(endpoint: string, body: any, params?: HttpParams): Observable<T> {
    if (params) {
      return this.http.put<T>(this.baseApiUrl + endpoint, body, {params, headers: this.authHeader()});
    }
    return this.http.put<T>(this.baseApiUrl + endpoint, body, {headers: this.authHeader()});
  }

  public post<T>(endpoint: string, body: any, params?: HttpParams): Observable<T> {
    if (params) {
      return this.http.post<T>(this.baseApiUrl + endpoint, body, {params, headers: this.authHeader()});
    }
    return this.http.post<T>(this.baseApiUrl + endpoint, body, {headers: this.authHeader()});
  }

  public delete<T>(endpoint: string, params?: HttpParams): Observable<T> {
    if (params) {
      return this.http.delete<T>(this.baseApiUrl + endpoint, {params, headers: this.authHeader()});
    }
    return this.http.delete<T>(this.baseApiUrl + endpoint, {headers: this.authHeader()});
  }

  public authHeader(): HttpHeaders {
    let headers = new HttpHeaders();
    let token = this.getToken();
    if (token)
      headers = headers.append('Authorization', 'Bearer ' + token);
    return headers;
  }

  public setToken(token: string | null): void {
    if (token)
      localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }

  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  public isAuthenticated(): boolean {
    return this.getToken() != null;
  }
}

export abstract class AbstractApiService {
  protected readonly baseEndpoint: string;

  constructor(baseEndpoint: string) {
    this.baseEndpoint = baseEndpoint;
  }

  protected endpoint(endpoint?: string): string {
    if (!endpoint)
      return this.baseEndpoint;
    return this.baseEndpoint + endpoint;
  }
}

export interface IApiService {
  get: (endpoint: string, params?: HttpParams) => Observable<any>;
  put: (endpoint: string, params?: HttpParams) => Observable<any>;
  post: (endpoint: string, body: any, params?: HttpParams) => Observable<any>;
  delete: (endpoint: string, params?: HttpParams) => Observable<any>;
}
