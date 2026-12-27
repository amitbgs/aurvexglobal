import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { COMPANY } from '../data';

@Component({ template: `
  <section class="wrap"><h1>Contact us</h1>
    <p>{{ c.address }}</p>
    <p>@for (p of c.phones; track p) { <a href="tel:+91{{ p }}">+91 {{ p }}</a> <a href="https://wa.me/91{{ p }}" target="_blank" rel="noopener">WhatsApp</a><br> }</p>
    @if (c.email) { <p><a href="mailto:{{ c.email }}">{{ c.email }}</a></p> }
    <iframe [src]="map" title="Our location on Google Maps" loading="lazy"></iframe>
  </section>` })
export class Contact {
  c = COMPANY;
  map = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://www.google.com/maps?q=${encodeURIComponent('C-125, Sector 2, Noida 201301')}&output=embed`);
}
