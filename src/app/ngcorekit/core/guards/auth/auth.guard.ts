import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { UtilityService } from '../../services/utilityservice/utility.service';
import { ToastService } from '../../services/toastService/toast.service';


export const authGuard: CanActivateFn = (route, state): Observable<boolean | UrlTree> => {
  const router = inject(Router);
  const utilityService = inject(UtilityService);
  const toastService = inject(ToastService);

  const token = utilityService.getToken();

  let isLoggedInUser: boolean = false;

  if (token !== null && token !== undefined && !utilityService.isTokenExpired()) {
    isLoggedInUser = true;
  } else {
    isLoggedInUser = false
    toastService.error("Invalid token or expired!", "Invalid token", 5000);
  }

  return of(isLoggedInUser ? true : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } }));
};