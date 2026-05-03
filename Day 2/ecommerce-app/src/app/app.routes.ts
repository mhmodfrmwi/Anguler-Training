import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home').then((m) => m.Home) },
  { path: 'contact', loadComponent: () => import('./contact/contact').then((m) => m.Contact) },
  { path: 'products', loadComponent: () => import('./products/products').then((m) => m.Products) },
  {
    path: 'products/:id',
    loadComponent: () => import('./product-details/product-details').then((m) => m.ProductDetails),
  },
  { path: '**', redirectTo: 'home' },
];
