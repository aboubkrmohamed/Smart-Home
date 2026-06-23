import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../services/data.service';
import { LanguageService } from '../../services/language.service';

@Component({ selector: 'app-services', standalone: true, imports: [MatIconModule], templateUrl: './services.component.html', styleUrl: './services.component.scss' })
export class ServicesComponent {
  lang = inject(LanguageService);
  data = inject(DataService);
}
