import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../services/data.service';
import { LanguageService } from '../../services/language.service';

@Component({ selector: 'app-why-us', standalone: true, imports: [MatIconModule], templateUrl: './why-us.component.html', styleUrl: './why-us.component.scss' })
export class WhyUsComponent {
  lang = inject(LanguageService);
  data = inject(DataService);
}
