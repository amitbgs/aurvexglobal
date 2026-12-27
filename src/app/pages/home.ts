import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, PRODUCTS } from '../data';
import { ProductCard } from '../product-card';

@Component({
  imports: [RouterLink, ProductCard],
  template: `
  <section class="hero"><div class="wrap">
    <div class="hero-copy">
      <span class="eyebrow">Bulk components, made simple</span>
      <h1>Electronic components, supplied in bulk</h1>
      <p>Switches, USB connectors, power jacks and UFL connectors for manufacturers, OEMs and distributors.</p>
      <div class="hero-actions">
        <a class="btn light" routerLink="/quote">Request a quotation</a>
        <a class="text-link" routerLink="/products">Explore products</a>
      </div>
    </div>
    <div class="hero-panel">
      <strong>Trusted sourcing</strong>
      <span>Competitive bulk rates</span>
      <span>MOQ-based quotations</span>
      <span>Quick WhatsApp support</span>
    </div>
  </div></section>
  <section class="wrap product-section"><div class="section-heading">
    <div><span class="eyebrow">Popular range</span><h2>Our components</h2></div>
    <a routerLink="/products">View all products</a>
  </div>
    <div class="grid">@for (p of featured; track p.id) { <app-product-card [product]="p" /> }</div>
  </section>
  <section class="tint"><div class="wrap cols">
    <div><h3>Competitive pricing</h3><p>Rates set by your quantity and order volume.</p></div>
    <div><h3>Bulk supply</h3><p>Supply solutions for production and distribution needs.</p></div>
    <div><h3>Reliable sourcing</h3><p>Dependable products and customer-focused service.</p></div>
  </div></section>
  <section class="wrap"><h2>MOQ-based pricing</h2>
    <p>We don’t publish fixed prices. Tell us the component, specification and quantity, and our team will send you a quotation.</p>
    <p>Call @for (p of c.phones; track p) { <a href="tel:+91{{ p }}">+91 {{ p }}</a> }</p>
  </section>`,
})
export class Home { c = COMPANY; featured = [0, 1, 4, 9].map(i => PRODUCTS[i]); }
