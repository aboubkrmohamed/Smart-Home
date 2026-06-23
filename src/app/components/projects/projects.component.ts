import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../services/data.service';
import { LanguageService } from '../../services/language.service';

@Component({ selector: 'app-projects', standalone: true, imports: [MatIconModule], templateUrl: './projects.component.html', styleUrl: './projects.component.scss' })
export class ProjectsComponent {
  lang = inject(LanguageService);
  data = inject(DataService);
  icons = ['living', 'bed', 'corporate_fare', 'kitchen', 'security', 'chair'];
}
