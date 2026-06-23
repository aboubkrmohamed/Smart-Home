import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { LanguageService } from '../../services/language.service';

@Component({ selector: 'app-footer', standalone: true, imports: [MatIconModule, MatButtonModule], templateUrl: './footer.component.html', styleUrl: './footer.component.scss' })
export class FooterComponent {
  lang = inject(LanguageService);
  year = new Date().getFullYear();

  socials = [
    { icon: 'chat', label: 'WhatsApp', href: 'https://wa.me/201000000000', color: '#25d366' },
    { icon: 'facebook', label: 'Facebook', href: 'https://facebook.com', color: '#1877f2' },
    { icon: 'camera_alt', label: 'Instagram', href: 'https://instagram.com', color: '#e1306c' },
    { icon: 'videocam', label: 'TikTok', href: 'https://tiktok.com', color: '#010101' },
  ];

  links() {
    return this.lang.isAr() ? [
      { label: 'الرئيسية', anchor: '#hero' },
      { label: 'عن الشركة', anchor: '#about' },
      { label: 'خدماتنا', anchor: '#services' },
      { label: 'مشاريعنا', anchor: '#projects' },
      { label: 'تواصل معنا', anchor: '#contact' },
    ] : [
      { label: 'Home', anchor: '#hero' },
      { label: 'About', anchor: '#about' },
      { label: 'Services', anchor: '#services' },
      { label: 'Projects', anchor: '#projects' },
      { label: 'Contact', anchor: '#contact' },
    ];
  }

  scrollTo(a: string) { document.querySelector(a)?.scrollIntoView({ behavior: 'smooth' }); }
  scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
