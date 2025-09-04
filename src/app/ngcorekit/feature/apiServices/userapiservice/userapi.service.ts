import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/apiService/api.service';
import { Observable } from 'rxjs';
import { apiendpoints } from '../../../core/models/interfaces/apiendpoints';
import { Environment } from 'src/environments/environment.dev';

@Injectable({
  providedIn: 'root'
})
export class UserApiService {

  readonly baseUrl = Environment.apiUrl;

  constructor(private _apiService: ApiService) { }

  getPosts(): Observable<any> {
    return this._apiService.get(this.baseUrl, apiendpoints.posts);
  }

  getPostById(params: {id: number }): Observable<any> {
    return this._apiService.get(this.baseUrl, apiendpoints.posts, params);
  }

  getPhotos(): Observable<any> {
    return this._apiService.get(this.baseUrl, apiendpoints.photos);
  }

   getPhotoById(params: {id: number }): Observable<any> {
    return this._apiService.get(this.baseUrl, apiendpoints.photos, params);
  }

  post(payload: any): Observable<any> {
    return this._apiService.post(this.baseUrl, apiendpoints.posts, payload);
  }
}
