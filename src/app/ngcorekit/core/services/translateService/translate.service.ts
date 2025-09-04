import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of, shareReplay, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslateService {

  private jsonData: any = null;
  private languageLoaded: string | null = null;
  private loading$: Observable<any> | null = null;
  private languageSubject = new BehaviorSubject<string>('en'); // default to 'en'
  language$ = this.languageSubject.asObservable();

  constructor(private _http: HttpClient) { }

  setLanguage(language: string): Promise<void> {
    return new Promise((resolve) => {
      this.loadTranslations(language).subscribe(() => {
        this.languageSubject.next(language);
        resolve(); // Notify that language is set
      });
    });
  }

  getCurrentLanguage(): string {
    return this.languageLoaded || 'en';
  }

  loadTranslations(language: string): Observable<any> {
    if (!language) {
      language = 'en';
    }

    // return this.loading$;
    if (this.languageLoaded === language && this.jsonData) {
      return of(this.jsonData);
    }

    if (this.loading$) {
      return this.loading$;
    }

    this.loading$ = this._http.get(`assets/i18n/${language}.json`).pipe(
      tap(data => {
        this.jsonData = data;
        this.languageLoaded = language;
        this.loading$ = null;
      }),
      catchError(err => {
        console.error('Failed to load translation JSON', err);
        this.loading$ = null;
        return of(null);
      }),
      shareReplay(1)
    );

    return this.loading$;
  }

  getTranslation(keyPath: string): string {
    if (!this.jsonData) {
      return '';
    }

    const keys = keyPath.split('.');
    let current = this.jsonData;

    for (const key of keys) {
      if (current && typeof current === 'object' && current.hasOwnProperty(key)) {
        current = current[key];
      } else {
        return '';
      }
    }

    return typeof current === 'string' ? current : String(current);
  }
}
