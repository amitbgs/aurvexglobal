import { Component, computed, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { CATEGORIES, PRODUCTS } from '../data';
import { ProductCard } from '../product-card';

@Component({
  imports: [ProductCard],
  template: `
  <section class="wrap">
    <h1>{{ rates() ? 'Electronic Components – Rates as per MOQ' : 'Our products' }}</h1>
    @if (rates()) { <p>Rates depend on quantity, MOQ, specifications and order volume. Request a price for bulk or customised quotations.</p> }
    <div class="filters">
      @for (cat of cats; track cat) {
        <button [class.on]="selected() === cat" [attr.aria-pressed]="selected() === cat" (click)="selected.set(cat)">{{ cat }}</button>
      }
    </div>
    <div class="grid">@for (p of list(); track p.id) { <app-product-card [product]="p" /> }</div>
  </section>`,
})
export class Products {
  rates = input<boolean>();
  cats = ['All', ...CATEGORIES];
  selected = signal('All');
  private route = inject(ActivatedRoute);
  query = toSignal(this.route.queryParamMap.pipe(map(params => params.get('q')?.trim().toLowerCase() ?? '')), {
    initialValue: '',
  });
  list = computed(() => {
    const query = this.query();
    return PRODUCTS.filter(p =>
      (this.selected() === 'All' || p.category === this.selected()) &&
      (!query || `${p.name} ${p.category} ${p.spec}`.toLowerCase().includes(query)));
  });
}
