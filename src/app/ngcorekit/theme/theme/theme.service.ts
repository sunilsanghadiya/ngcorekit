import { effect, Injectable, signal } from '@angular/core';
import { NzConfigService } from 'ng-zorro-antd/core/config';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
private theme = signal<string>('light');

  constructor(private nzConfigService: NzConfigService) {
    const savedTheme = localStorage.getItem('theme') || 'light';
    this.theme.set(savedTheme);
    this.applyTheme(savedTheme);

    effect(() => {
      const currentTheme = this.theme();
      localStorage.setItem('theme', currentTheme);
      this.applyTheme(currentTheme);
    });
  }

  getTheme(): string { return this.theme(); }

  setTheme(theme: string): void { this.theme.set(theme); }

  toggleTheme(): void { this.setTheme(this.getTheme() === 'light' ? 'dark' : 'light'); }

  private applyTheme(theme: string): void {
    document.documentElement.setAttributeCASCADE('data-theme', theme);
    const themeConfig = theme === 'dark'
      ? {
          token: {
            colorPrimary: '#1890ff',
            colorBgBase: '#1f1f1f',
            colorTextBase: '#ffffff',
          },
        }
      : {
          token: {
            colorPrimary: '#1890ff',
            colorBgBase: '#ffffff',
            colorTextBase: '#000000',
          },
        };
    this.nzConfigService.set('theme', themeConfig);
  }
}
