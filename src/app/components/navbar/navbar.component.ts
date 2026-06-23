import { Component, inject, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  theme = inject(ThemeService);
  lang = inject(LanguageService);
  scrolled = signal(false);
  menuOpen = signal(false);

  get links() {
    return this.lang.isAr() ? [
      { label: 'الرئيسية', anchor: '#hero' },
      { label: 'عن الشركة', anchor: '#about' },
      { label: 'خدماتنا', anchor: '#services' },
      { label: 'لماذا نحن', anchor: '#why-us' },
      { label: 'منتجاتنا', anchor: '#products' },
      { label: 'مشاريعنا', anchor: '#projects' },
      { label: 'آراء العملاء', anchor: '#testimonials' },
      { label: 'تواصل معنا', anchor: '#contact' },
    ] : [
      { label: 'Home', anchor: '#hero' },
      { label: 'About', anchor: '#about' },
      { label: 'Services', anchor: '#services' },
      { label: 'Why Us', anchor: '#why-us' },
      { label: 'Products', anchor: '#products' },
      { label: 'Projects', anchor: '#projects' },
      { label: 'Testimonials', anchor: '#testimonials' },
      { label: 'Contact', anchor: '#contact' },
    ];
  }

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 60); }

  scrollTo(anchor: string) {
    this.menuOpen.set(false);
    document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleMenu() { this.menuOpen.update(v => !v); }
}
