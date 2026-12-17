import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Auth } from '../services/auth';

export const supabaseInterceptor: HttpInterceptorFn = (req, next) => {

  if (!req.url.startsWith(environment.supabaseUrl)) {
    return next(req);
  }

  const headers: Record<string, string> = { apikey: environment.supabaseKey };


  const token = inject(Auth).getToken();
  const esLogin = req.url.includes('/auth/v1/token');
  if (token && !esLogin) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return next(req.clone({ setHeaders: headers }));
};
