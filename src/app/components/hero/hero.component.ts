import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  lang = inject(LanguageService);
  tagline = signal('');
  private timer: ReturnType<typeof setTimeout> | null = null;
  private idx = 0; private ch = 0; private deleting = false;

  get phrases() {
    return this.lang.isAr()
      ? ['اجعل منزلك أذكى 🏠', 'تحكم في كل شيء 📱', 'أمان وراحة لا مثيل لهما ✨']
      : ['Make Your Home Smarter 🏠', 'Control Everything Remotely 📱', 'Safety & Comfort Redefined ✨'];
  }

  ngOnInit() { this.type(); }
  ngOnDestroy() { if (this.timer) clearTimeout(this.timer); }

  private type() {
    const full = this.phrases[this.idx];
    if (!this.deleting) {
      this.tagline.set(full.substring(0, ++this.ch));
      if (this.ch === full.length) { this.deleting = true; this.timer = setTimeout(() => this.type(), 1800); return; }
    } else {
      this.tagline.set(full.substring(0, --this.ch));
      if (this.ch === 0) { this.deleting = false; this.idx = (this.idx + 1) % this.phrases.length; }
    }
    this.timer = setTimeout(() => this.type(), this.deleting ? 55 : 90);
  }

  scrollTo(id: string) { document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }); }
}
