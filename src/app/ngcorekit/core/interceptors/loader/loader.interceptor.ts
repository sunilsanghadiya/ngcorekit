import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { UtilityService } from '../../services/utilityservice/utility.service';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loader = inject(UtilityService);
  loader.show(true);

  return next(req).pipe(tap((event: any) => {
    if (event.type === HttpEventType.Response) {
      loader.hide(false);
    }
  }));
};
