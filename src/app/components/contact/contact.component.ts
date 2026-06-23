import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact', standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  templateUrl: './contact.component.html', styleUrl: './contact.component.scss'
})
export class ContactComponent {
  lang = inject(LanguageService);
  private fb = inject(FormBuilder);
  private snack = inject(MatSnackBar);
  sending = signal(false);
  sent = signal(false);

  form = this.fb.group({
    name:    ['', [Validators.required, Validators.minLength(2)]],
    phone:   ['', [Validators.required, Validators.pattern(/^[\d\s\+\-]{8,}$/)]],
    email:   ['', [Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  contactItems = [
    { icon: 'phone', labelEn: 'Phone', labelAr: 'هاتف', val: '01000000000' },
    { icon: 'whatsapp', labelEn: 'WhatsApp', labelAr: 'واتساب', val: '01000000000' },
    { icon: 'location_on', labelEn: 'Location', labelAr: 'الموقع', val: 'Cairo, Egypt' },
    { icon: 'mail', labelEn: 'Email', labelAr: 'البريد', val: 'info@smarthome.eg' },
  ];

  async submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.sending.set(true);
    await new Promise(r => setTimeout(r, 1400));
    this.sending.set(false);
    this.sent.set(true);
    this.snack.open(this.lang.t('Message sent! We\'ll contact you soon 🚀', 'تم الإرسال! سنتواصل معك قريباً 🚀'), 'OK', { duration: 4000 });
  }

  reset() { this.sent.set(false); this.form.reset(); }
}
