import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import  * as CryptoJS from 'crypto-js';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Environment } from 'src/environments/environment.dev';
import { ToastService } from '../../services/toastService/toast.service';

export const encryptionInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const router = inject(Router);
  const toastr = inject(ToastService);

  const key = Environment.key;
  const iv = Environment.iv;

  let clonedReq = req;

  // Encrypt request body
  if (req.body) {
    const encryptedBody = encryptRequestData(req.body, key, iv);
    clonedReq = req.clone({ body: encryptedBody });
  }

  return next(clonedReq).pipe(
    map((event: HttpEvent<any>) => {
      if (event instanceof HttpResponse && event.body) {
        const decryptedBody = decryptResponseData(event.body, key, iv);
        return event.clone({ body: decryptedBody });
      }
      return event;
    }),
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        toastr.success("Your session has expired. Please log in again to continue.");
        router.navigate(['/login']);
      }
      return throwError(() => new Error(error.message));
    })
  );
};

function encryptRequestData(data: any, key: string, iv: string): string {
  const encrypted = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    key,
    { iv: CryptoJS.enc.Utf8.parse(iv), mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
  );
  return JSON.stringify({ dataValue: encrypted.toString() });
}

function decryptResponseData(encryptedData: any, key: string, iv: string): any {
  if (encryptedData.data) {
    const bytes = CryptoJS.AES.decrypt(
      encryptedData.data,
      key,
      { iv: CryptoJS.enc.Utf8.parse(iv), mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
    );
    const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
    try {
      encryptedData.data = JSON.parse(decryptedData);
    } catch {
      console.error('Decrypted data is not valid JSON:', decryptedData);
      encryptedData.data = decryptedData;
    }
  }
  return encryptedData;
}
