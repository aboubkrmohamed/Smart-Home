import { Injectable, signal, effect } from '@angular/core';

export type Lang = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  lang = signal<Lang>('ar');

  constructor() {
    const saved = localStorage.getItem('sh-lang') as Lang;
    if (saved) this.lang.set(saved);
    effect(() => {
      const l = this.lang();
      document.documentElement.setAttribute('lang', l);
      document.documentElement.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
      localStorage.setItem('sh-lang', l);
    });
  }

  toggle() { this.lang.update(l => l === 'ar' ? 'en' : 'ar'); }
  isAr() { return this.lang() === 'ar'; }

  t(en: string, ar: string): string {
    return this.lang() === 'ar' ? ar : en;
  }
}
