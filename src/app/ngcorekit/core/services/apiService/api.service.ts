import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // public baseUrl = Environment.apiUrl;

  constructor(public http: HttpClient) { }


  get<T>(baseUrl: string, endpoint: string, params?: any): Observable<T> {
    return this.http.get<T>(`${baseUrl}/${endpoint}`, { params: this.buildParams(params), withCredentials: true })
      .pipe(catchError(this.handleError));
  }

  post<T>(baseUrl: string, endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${baseUrl}/${endpoint}`, body)
      .pipe(catchError(this.handleError));
  }

  put<T>(baseUrl: string, endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${baseUrl}/${endpoint}`, body, { withCredentials: true })
      .pipe(catchError(this.handleError));
  }

  delete<T>(baseUrl: string, endpoint: string): Observable<T> {
    return this.http.delete<T>(`${baseUrl}/${endpoint}`, { withCredentials: true })
      .pipe(catchError(this.handleError));
  }


  private buildParams(params: any): HttpParams {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined && params[key] !== '') {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return httpParams;
  }

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => new Error(error?.error?.message || 'Something went wrong!'));
  }
}
