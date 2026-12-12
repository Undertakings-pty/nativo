import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Nativo — Cuidado personal para hombres',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'productos',
    title: 'Productos — Nativo',
    loadComponent: () => import('./pages/products/products').then((m) => m.Products),
  },
  {
    path: 'productos/:slug',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: 'nosotros',
    title: 'Nosotros — Nativo',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'contacto',
    title: 'Contacto — Nativo',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'registro',
    title: 'Regístrate — Nativo',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  { path: 'acceder', redirectTo: 'registro' },
  {
    path: 'checkout',
    title: 'Finalizar compra — Nativo',
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: '**',
    title: 'Página no encontrada — Nativo',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
