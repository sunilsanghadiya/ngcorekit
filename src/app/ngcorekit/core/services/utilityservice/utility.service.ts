import { HttpContextToken, HttpHeaders } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { Environment } from '../../../../../environments/environment.dev';
import { ApiService } from '../apiService/api.service';
import { apiendpoints } from '../../models/interfaces/apiendpoints';
import { jwtDecode } from 'jwt-decode';


export interface JWTPayload {
  exp: number; // expiration time in seconds
  iat?: number; // issued at
  sub?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class UtilityService {

  textTruncateLimit: number = 5;

  readonly baseUrl = Environment.apiUrl;

  constructor(private _apiService: ApiService) { }

  _isLoading = signal(false);
  isLoading = this._isLoading;

  show(state: boolean) {
    this.isLoading.set(state);
  }

  hide(state: boolean) {
    this.isLoading.set(state);
  }

  public mergeHeaders(baseHeaders: HttpHeaders, additionalHeaders: Record<string, string>): HttpHeaders {
    let headers = baseHeaders;

    // Add or override headers with the additional ones
    for (const [key, value] of Object.entries(additionalHeaders)) {
      if (value !== undefined && value !== null) {
        headers = headers.set(key, value);
      }
    }

    return headers;
  }

  public ADDITIONAL_HEADERS = new HttpContextToken<Record<string, string>>(() => ({}));

  async generateLocalStorageKey(key: string): Promise<CryptoKey> {
    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey('raw', encoder.encode(key), { name: 'PBKDF2' }, false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: encoder.encode('a-unique-salt'), // Use a fixed or dynamic salt
        iterations: 100000,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async encryptLocalStorageData(data: any, key: CryptoKey): Promise<{ iv: Uint8Array; encrypted: ArrayBuffer }> {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key,
      new TextEncoder().encode(JSON.stringify(data))
    );
    return { iv, encrypted };
  }

  async decryptLocalStorageData(): Promise<any> {
    const storedData = localStorage.getItem('storedData');
    if (!storedData) return null;

    try {
      const { iv, data } = JSON.parse(storedData);
      const key = await this.generateLocalStorageKey(Environment.secretKeyLocalStorage);
      if (key) {
        const decrypted = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: new Uint8Array(iv) },
          key,
          new Uint8Array(data).buffer
        );
        return JSON.parse(new TextDecoder().decode(decrypted));
      }
      return null;
    } catch (error) {
      console.error('Decryption error:', error);
      return null;
    }
  }

  async prepareEncryptLocalStorageData(value: any) {
    try {
      const key = await this.generateLocalStorageKey(Environment.secretKeyLocalStorage);
      const encrypted = await this.encryptLocalStorageData(value, key);

      if (localStorage.getItem("storedData")) {
        localStorage.clear();
      }

      localStorage.setItem("storedData", JSON.stringify({
        iv: Array.from(encrypted.iv),
        data: Array.from(new Uint8Array(encrypted.encrypted)),
      }));
    } catch (error) {
      console.error('Encryption error:', error);
    }
  }

  async prepareDecryptLocalStorageData() {
    return await this.decryptLocalStorageData();
  }

  checkApiStatus() {
    return this._apiService.get(this.baseUrl, apiendpoints.healthcheck).pipe(
      catchError((error) => {
        return of(false);
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem(Environment.accessToken);
  }

  decodeToken(): JWTPayload | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      return jwtDecode<JWTPayload>(token);
    } catch (error) {
      console.error('Invalid token', error);
      return null;
    }
  }

  isTokenExpired(): boolean {
    const decoded = this.decodeToken();
    if (!decoded?.exp) return true;

    const now = Math.floor(Date.now() / 1000); // current time in seconds
    return decoded.exp < now;
  }
}
