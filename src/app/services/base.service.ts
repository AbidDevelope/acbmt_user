import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BaseService {

  private apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }

  private createHeaders(customHeaders?: { [key: string]: string }): HttpHeaders {
    let headers = new HttpHeaders();
    if (customHeaders) {
      for (const key of Object.keys(customHeaders)) {
        headers = headers.set(key, customHeaders[key]);
      }
    }
    return headers;
  }

  get<T>(endpoint: string, customHeaders?: { [key: string]: string }): Observable<T> {
    const headers = this.createHeaders(customHeaders);
    return this.http.get<T>(`${this.apiUrl}${endpoint}`, { headers });
  }

  post<T>(endpoint: string, data: any, customHeaders?: { [key: string]: string }): Observable<T> {
    const headers = this.createHeaders(customHeaders);
    return this.http.post<T>(`${this.apiUrl}${endpoint}`, data, { headers });
  }

  put<T>(endpoint: string, data: any, customHeaders?: { [key: string]: string }): Observable<T> {
    const headers = this.createHeaders(customHeaders);
    return this.http.put<T>(`${this.apiUrl}${endpoint}`, data, { headers });
  }

  delete<T>(endpoint: string, customHeaders?: { [key: string]: string }): Observable<T> {
    const headers = this.createHeaders(customHeaders);
    return this.http.delete<T>(`${this.apiUrl}${endpoint}`, { headers });
  }
}
