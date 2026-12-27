import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { About } from './pages/about';
import { Products } from './pages/products';
import { Quote } from './pages/quote';
import { Contact } from './pages/contact';

const t = (s: string) => `${s} | AURVEX GLOBAL`;
export const routes: Routes = [
  { path: '', component: Home, title: t('Electronic Components Supplier') },
  { path: 'about', component: About, title: t('About Us') },
  { path: 'products', component: Products, title: t('Our Products') },
  { path: 'components', component: Products, title: t('Electronic Components – Rates as per MOQ'), data: { rates: true } },
  { path: 'quote', component: Quote, title: t('Request a Quotation') },
  { path: 'contact', component: Contact, title: t('Contact Us') },
  { path: '**', redirectTo: '' },
];
