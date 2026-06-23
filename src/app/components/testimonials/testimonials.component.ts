import { Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../services/data.service';
import { LanguageService } from '../../services/language.service';

@Component({ selector: 'app-testimonials', standalone: true, imports: [MatIconModule, MatButtonModule], templateUrl: './testimonials.component.html', styleUrl: './testimonials.component.scss' })
export class TestimonialsComponent {
  lang = inject(LanguageService);
  data = inject(DataService);
  active = signal(0);

  prev() { this.active.update(i => (i - 1 + this.data.testimonials.length) % this.data.testimonials.length); }
  next() { this.active.update(i => (i + 1) % this.data.testimonials.length); }
  stars(n: number) { return Array(n).fill(0); }
}
