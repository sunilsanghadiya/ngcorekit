import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthApiService } from 'src/app/ngcorekit/feature/apiServices/authApiService/authApi.service';
import { UtilityService } from '../../services/utilityservice/utility.service';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthApiService);
  const utilityService = inject(UtilityService);
  const router = inject(Router);
  const tokenKey = localStorage.getItem('accessToken') ?? "";

  const authToken = utilityService.getToken();

  let authReq = req;

  if (authToken) {
    authReq = req.clone({
      setHeaders: {
        ContentType: 'application/json',
        Authorization: `Bearer ${authToken}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 || error.status === 403) {
         localStorage.removeItem(tokenKey);
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
