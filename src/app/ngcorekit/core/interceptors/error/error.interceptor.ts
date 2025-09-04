import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { UtilityService } from '../../services/utilityservice/utility.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
 const router = inject(Router);
  const loader = inject(UtilityService)

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      loader.hide(false);
      let errorMessage = 'An unknown error occurred!';

      if (error.status === 401) {
        errorMessage = 'Unauthorized! Redirecting to login.';
        router.navigate(['/login']);
      } else if (error.status === 403) {
        errorMessage = 'Access Denied!';
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      }
      console.log('Error:', errorMessage + " " + error.url);
      return throwError(() => errorMessage);
    })
  );
};
