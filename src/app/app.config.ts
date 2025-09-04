import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideClientHydration, withEventReplay, withHttpTransferCacheOptions } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { TranslateService } from './ngcorekit/core/services/translateService/translate.service';
import { errorInterceptor } from './ngcorekit/core/interceptors/error/error.interceptor';
import { loaderInterceptor } from './ngcorekit/core/interceptors/loader/loader.interceptor';
import { apitimingInterceptor } from './ngcorekit/core/interceptors/apiTimining/apitiming.interceptor';
import { AuthInterceptor } from './ngcorekit/core/interceptors/authInterceptor/auth.interceptor';
import { encryptionInterceptor } from './ngcorekit/core/interceptors/EncryptionInterceptor/encryption.interceptor';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { FormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

registerLocaleData(en);


export const appConfig: ApplicationConfig = {
  providers: [
    TranslateService,
    provideAnimations(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay(), withHttpTransferCacheOptions({ includePostRequests: true })),
    provideHttpClient(withInterceptors([
      loaderInterceptor,
      errorInterceptor,
      apitimingInterceptor,
      AuthInterceptor,
      // encryptionInterceptor
    ]), withFetch()), provideNzI18n(en_US), importProvidersFrom(FormsModule), provideAnimationsAsync(), provideHttpClient()
  ]
};