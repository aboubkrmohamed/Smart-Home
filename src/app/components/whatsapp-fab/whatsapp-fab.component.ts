import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-whatsapp-fab', standalone: true, imports: [],
  templateUrl: './whatsapp-fab.component.html', styleUrl: './whatsapp-fab.component.scss'
})
export class WhatsappFabComponent {
  lang = inject(LanguageService);
  href = 'https://wa.me/201000000000?text=' + encodeURIComponent('مرحباً، أريد الاستفسار عن خدمات المنازل الذكية');
}
