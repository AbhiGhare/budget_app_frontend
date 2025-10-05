import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
   private apiUrl = `${environment.apiUrl}/auth`;
  private currentUser: any = null;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http
      .post<any>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(res => {
          if (res && res.token) {
            this.currentUser = res.user;
            localStorage.setItem('user', JSON.stringify(res.user));
            localStorage.setItem('token', res.token);
          } else {
            throw new Error('Invalid login response');
          }
        })
      );
  }

  register(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, { username, password }).pipe(
      tap(res => {
        this.currentUser = res.user;
        // localStorage.setItem('user', JSON.stringify(res.user));
        // localStorage.setItem('token', res.token);
      })
    );
  }

  getUser() {
    if (!this.currentUser) {
      const stored = localStorage.getItem('user');
      if (stored) this.currentUser = JSON.parse(stored);
    }
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
  isLoggedIn(): boolean {
  return !!localStorage.getItem('token'); // true if token exists
}
/** 👑 Check if logged-in user is admin */
  isAdmin(): boolean {
    const user = this.getUser();
    return user && user.role === 'admin';   // assumes backend sends `role` field
  }

  /** 🔒 Get token for API requests */
  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
