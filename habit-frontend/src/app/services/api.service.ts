import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  get(url: string) {
    return this.http.get(`${environment.apiUrl}${url}`);
  }

  post(url: string, data: any) {
    return this.http.post(`${environment.apiUrl}${url}`, data);
  }

  put(url: string, data: any) {
    return this.http.put(`${environment.apiUrl}${url}`, data);
  }

  patch(url: string, data: any) {
    return this.http.patch(`${environment.apiUrl}${url}`, data);
  }


}
