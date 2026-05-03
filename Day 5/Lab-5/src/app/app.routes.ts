import { Routes } from '@angular/router';
// استدعاء الكلاسات بتاعتنا
import { ContactUs } from './components/contact-us/contact-us';
import { Checkout } from './components/checkout/checkout';
import { Login } from './components/login/login';

export const routes: Routes = [
  { path: 'contact', component: ContactUs },
  { path: 'checkout', component: Checkout },
  { path: 'login', component: Login },
  { path: '', redirectTo: '/contact', pathMatch: 'full' },
];
