import { Component, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { COMPANY, PRODUCTS, whatsappUrl } from '../data';

@Component({
  imports: [ReactiveFormsModule],
  template: `
  <section class="wrap narrow"><h1>Request a quotation</h1>
    <p>Your enquiry opens in WhatsApp{{ email ? ' or email' : '' }} with the details filled in. Press send there to reach our team.</p>
    <form [formGroup]="form" (ngSubmit)="send('whatsapp')">
      @for (f of fields; track f[0]) {
        <label>{{ f[1] }}
          @if (f[0] === 'product') {
            <select formControlName="product"><option value="">Choose a product</option>
              @for (p of products; track p.id) { <option>{{ p.name }}</option> }
              <option>Other / custom requirement</option></select>
          } @else if (f[0] === 'notes') { <textarea rows="4" formControlName="notes"></textarea> }
          @else { <input [type]="f[2]" [formControlName]="f[0]"> }
          @if (form.get(f[0])?.touched && form.get(f[0])?.invalid) { <small>Enter a valid {{ f[1].toLowerCase() }}.</small> }
        </label>
      }
      <button class="btn" type="submit">Request a quotation on WhatsApp</button>
      @if (email) { <button class="btn" type="button" (click)="send('email')">Send by email</button> }
    </form>
  </section>`,
})
export class Quote {
  product = input<string>();
  products = PRODUCTS;
  email = COMPANY.email;
  private req = Validators.required;
  form = inject(FormBuilder).nonNullable.group({
    company: ['', this.req], person: ['', this.req],
    mobile: ['', [this.req, Validators.pattern(/^(\+91[ -]?)?[6-9]\d{9}$/)]],
    email: ['', [this.req, Validators.email]],
    product: ['', this.req], quantity: ['', [this.req, Validators.pattern(/^[1-9]\d*$/)]],
    moq: [''], target: [''], notes: [''],
  });
  fields = [['company', 'Company name', 'text'], ['person', 'Contact person name', 'text'],
    ['mobile', 'Mobile number', 'tel'], ['email', 'Email address', 'email'],
    ['product', 'Product required', ''], ['quantity', 'Required quantity', 'text'],
    ['moq', 'MOQ', 'text'], ['target', 'Target price (optional)', 'text'], ['notes', 'Additional requirements', '']];

  constructor() {
    effect(() => { const p = this.product(); if (p) this.form.patchValue({ product: p }); });
  }

  send(via: 'whatsapp' | 'email') {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v: Record<string, string> = this.form.getRawValue();
    const text = 'Quotation request\n' + this.fields.map(f => `${f[1]}: ${v[f[0]] || '-'}`).join('\n');
    if (via === 'whatsapp') window.open(whatsappUrl(text), '_blank', 'noopener');
    else location.href = `mailto:${this.email}?subject=Quotation request&body=${encodeURIComponent(text)}`;
  }
}
