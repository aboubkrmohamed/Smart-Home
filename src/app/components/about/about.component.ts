import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LanguageService } from '../../services/language.service';

@Component({ selector: 'app-about', standalone: true, imports: [MatButtonModule, MatIconModule], templateUrl: './about.component.html', styleUrl: './about.component.scss' })
export class AboutComponent {
  lang = inject(LanguageService);
  scrollTo(id: string) { document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }); }
}
