import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from './data';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  template: `
  <article class="card">
    <span class="card-category">{{ product().category }}</span>
    <div class="photo">
      @if (missing()) { <span>Photo coming soon</span> }
      @else { <img [src]="product().image" [alt]="product().name" loading="lazy" (error)="missing.set(true)"> }
    </div>
    <div class="card-copy">
      <h3>{{ product().name }}</h3>
      <p>{{ product().spec }}</p>
      <p class="moq"><strong>MOQ:</strong> {{ product().moq }}</p>
    </div>
    <a class="btn" routerLink="/quote" [queryParams]="{ product: product().name }">Request price</a>
  </article>`,
})
export class ProductCard {
  product = input.required<Product>();
  missing = signal(false);
}
