import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DataService } from '../../services/data.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-products', standalone: true,
  imports: [FormsModule, MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './products.component.html', styleUrl: './products.component.scss'
})
export class ProductsComponent {
  lang = inject(LanguageService);
  data = inject(DataService);

  search = signal('');
  page = signal(0);
  pageSize = 6;

  filtered = computed(() => {
    const q = this.search().toLowerCase();
    return this.data.products.filter(p =>
      p.en.toLowerCase().includes(q) || p.ar.includes(q) || p.brand.toLowerCase().includes(q)
    );
  });

  paged = computed(() => {
    const start = this.page() * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  totalPages = computed(() => Math.ceil(this.filtered().length / this.pageSize));

  onSearch(v: string) { this.search.set(v); this.page.set(0); }
  prevPage() { if (this.page() > 0) this.page.update(p => p - 1); }
  nextPage() { if (this.page() < this.totalPages() - 1) this.page.update(p => p + 1); }
  pages() { return Array.from({ length: this.totalPages() }, (_, i) => i); }
}
