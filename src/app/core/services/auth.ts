import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface LoginResponse {
  access_token: string;
}

@Service()
export class Auth {
  private http = inject(HttpClient);
  private baseUrl = `${environment.supabaseUrl}/auth/v1`;
  private tokenKey = 'access_token';

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/token?grant_type=password`, { email, password })
      .pipe(tap((res) => localStorage.setItem(this.tokenKey, res.access_token)));
  }

  logout() {
    
    return this.http
      .post(`${this.baseUrl}/logout`, {})
      .pipe(finalize(() => localStorage.removeItem(this.tokenKey)));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
