import { Injectable } from '@angular/core';
import { Observable, defer } from 'rxjs';
import { Environment } from '../../../../../environments/environment.dev';

@Injectable({
  providedIn: 'root'
})
export class RouteEncryptionService {

  private keyStr = Environment.routeEncryptionKey;

  private getKey(): Promise<CryptoKey> {
    const enc = new TextEncoder();
    const keyData = enc.encode(this.keyStr.padEnd(32).substring(0, 32));
    return crypto.subtle.importKey('raw', keyData, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  }

  encrypt(plainText: string): Observable<string> {
    return defer(async () => {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await this.getKey();
      const encoded = new TextEncoder().encode(plainText);

      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);

      const combined = new Uint8Array(iv.length + cipher.byteLength);
      combined.set(iv, 0);
      combined.set(new Uint8Array(cipher), iv.length);

      const base64 = btoa(String.fromCharCode(...combined));
      const safeBase64 = base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      
      return safeBase64;
    });
  }

  decrypt(encoded: string): Observable<string> {
    return defer(async () => {
      try {
        const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
        const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, '=');
        const combined = Uint8Array.from(atob(padded), c => c.charCodeAt(0));
        const iv = combined.slice(0, 12);
        const data = combined.slice(12);
        const key = await this.getKey();

        const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);

        return new TextDecoder().decode(decrypted);
      } catch (e) {
        console.error('Decryption failed', e);
        return '';
      }
    });
  }
}