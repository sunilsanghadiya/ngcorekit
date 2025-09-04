import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, forkJoin, map, of } from 'rxjs';
import { RouteEncryptionService } from '../../services/routeEncryptionService/routeEncryption.service';

export const decryptParamGuard: CanActivateFn = (route, state) => {
  
  const encryption = inject(RouteEncryptionService);
  const router = inject(Router);

  const encryptedParams = route.paramMap.keys.reduce((acc, key) => {
    const val = route.paramMap.get(key);
    if (val) acc[key] = val;
    return acc;
  }, {} as Record<string, string>);

  const decryptionObservables = Object.entries(encryptedParams).map(([key, value]) =>
    encryption.decrypt(value).pipe(map(decrypted => ({ key, decrypted })))
  );

  return forkJoin(decryptionObservables).pipe(
    map(decryptedPairs => {
      const decryptedMap: Record<string, string> = {};
      decryptedPairs.forEach(({ key, decrypted }) => {
        decryptedMap[key] = decrypted;
      });

      // Store decrypted values in history state
      history.replaceState({ ...history.state, decryptedParams: decryptedMap }, '');

      return true;
    }),
    catchError(err => {
      console.error('Route param decryption failed:', err);
      router.navigate(['/error']);
      return of(false);
    })
  );
};
