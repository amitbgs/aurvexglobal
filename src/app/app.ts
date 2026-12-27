import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { COMPANY, whatsappUrl } from './data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <header>
    <div class="header-main">
      <div class="wrap header-bar">
        <a routerLink="/" class="logo" aria-label="AURVEX GLOBAL home">
          <img src="images/Aurvexlogo.png" alt="AURVEX GLOBAL">
        </a>
        <form class="search" (submit)="search()">
          <input [value]="searchTerm" (input)="searchTerm = $any($event.target).value" name="search" aria-label="Search products" placeholder="Search for electronic components">
          <button type="submit" aria-label="Search">Search</button>
        </form>
        <a class="header-action" routerLink="/quote">Request quote</a>
        <button class="menu" (click)="open.set(!open())" [attr.aria-expanded]="open()">Menu</button>
      </div>
    </div>
    <div class="header-nav">
      <nav class="wrap" [class.open]="open()" (click)="open.set(false)">
        @for (l of links; track l[0]) {
          <a [routerLink]="l[0]" routerLinkActive="on" [routerLinkActiveOptions]="{exact: true}">{{ l[1] }}</a>
        }
      </nav>
    </div>
  </header>
  <main><router-outlet /></main>
  <footer><div class="wrap">
    <strong>{{ c.name }}</strong><p>{{ c.tagline }}</p><p>{{ c.address }}</p>
    <p>@for (p of c.phones; track p) { <a href="tel:+91{{ p }}">+91 {{ p }}</a> }</p>
  </div></footer>
  <a class="wa" [href]="wa" target="_blank" rel="noopener">WhatsApp us</a>`,
})
export class App {
  c = COMPANY;
  wa = whatsappUrl('Hello AURVEX GLOBAL, I have an enquiry.');
  open = signal(false);
  searchTerm = '';
  private router = inject(Router);
  links = [['/', 'Home'], ['/about', 'About Us'], ['/products', 'Our Products'],
    ['/components', 'Electronic Components'], ['/quote', 'Request a Quotation'], ['/contact', 'Contact Us']];

  search() {
    const query = this.searchTerm.trim();
    this.router.navigate(['/products'], { queryParams: query ? { q: query } : {} });
    return false;
  }
}
