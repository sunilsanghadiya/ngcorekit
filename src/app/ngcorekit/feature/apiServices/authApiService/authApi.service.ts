import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { apiendpoints } from 'src/app/ngcorekit/core/models/interfaces/apiendpoints';
import { ApiService } from 'src/app/ngcorekit/core/services/apiService/api.service';
import { LoginResponse } from '../../models/interfaces/loginResponse';
import { Environment } from '../../../../../environments/environment.dev';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {

  readonly baseUrl = Environment.apiUrl + '/auth'

  constructor(private _apiService: ApiService) { }

  register(body: any = {}): Observable<any> {
    return this._apiService.post(this.baseUrl, apiendpoints.register, body);
  }

  login(body: any = {}): Observable<LoginResponse> {
    return this._apiService.post(this.baseUrl, apiendpoints.login, body);
  }

  logout(): Observable<any> {
    return this._apiService.get(this.baseUrl, apiendpoints.logout);
  }

  isAuthenticated(): Observable<any> {
    return this._apiService.get(this.baseUrl, apiendpoints.isAuthenticated);
  }
  
}
