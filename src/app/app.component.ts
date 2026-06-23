import { Component, inject, OnInit } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ServicesComponent } from './components/services/services.component';
import { WhyUsComponent } from './components/why-us/why-us.component';
import { ProductsComponent } from './components/products/products.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsappFabComponent } from './components/whatsapp-fab/whatsapp-fab.component';
import { ThemeService } from './services/theme.service';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent, HeroComponent, AboutComponent,
    ServicesComponent, WhyUsComponent, ProductsComponent,
    ProjectsComponent, TestimonialsComponent, ContactComponent,
    FooterComponent, WhatsappFabComponent
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-about />
      <app-services />
      <app-why-us />
      <app-products />
      <app-projects />
      <app-testimonials />
      <app-contact />
    </main>
    <app-footer />
    <app-whatsapp-fab />
  `,
  styles: [`main { overflow-x: hidden; }`]
})
export class AppComponent implements OnInit {
  private theme = inject(ThemeService);
  private lang = inject(LanguageService);
  ngOnInit() { /* signals init via effects */ }
}
