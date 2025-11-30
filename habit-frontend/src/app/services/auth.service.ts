import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { BehaviorSubject, catchError, tap, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'habit_token';

  private userSubject = new BehaviorSubject<any>(null);
  public user$ = this.userSubject.asObservable();
  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(`${environment.apiUrl}/auth/login`, data)
      .pipe(tap((res: any) => {this.setToken(res)}),
    catchError((err)=> this.handleAuthError(err)));
  }

  register(data: any) {
    return this.http.post(`${environment.apiUrl}/auth/register`, data)
      .pipe(tap((res: any) => this.setToken(res)),
    
    catchError((err)=> this.handleAuthError(err)));
  }

  getUser() {
    return this.http.get(`${environment.apiUrl}/users/me`).pipe(tap((user: any) => {
      console.log("fetched user", user);
      this.userSubject.next(user);
    }));
  }

   getCsv( start:string, end:string, id:string) {

    return this.http.get(`${environment.apiUrl}/users/export/${id}?start=${start}&end=${end}`, { responseType: 'blob' }  );
  }

  setToken(res:any) {
    localStorage.setItem(this.tokenKey, res.token);
    console.log("setting user", res.user);
    // this.userSubject.next(res.user);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.userSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private handleAuthError(err: any) {
   let errMessage = "Something went wrong!"
    switch(err.status) {
      case 401: errMessage = "Invalid Email or Password!";
      break;
      case 409 : errMessage = "User already exists. Please login."
      break;
    }

    console.log("inside handle Auth", errMessage);
    return  throwError(() => errMessage);
  }
}
