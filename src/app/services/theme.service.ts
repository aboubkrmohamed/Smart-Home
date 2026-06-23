import { Injectable, signal, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDark = signal<boolean>(this.getInitial());
  constructor() {
    effect(() => {
      document.documentElement.setAttribute('data-theme', this.isDark() ? 'dark' : 'light');
      localStorage.setItem('sh-theme', this.isDark() ? 'dark' : 'light');
    });
  }
  toggle() { this.isDark.update(v => !v); }
  private getInitial(): boolean {
    const s = localStorage.getItem('sh-theme');
    return s ? s === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
