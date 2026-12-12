import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { delay, Observable, of, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ContactMessage,
  FREE_SHIPPING_FROM,
  Order,
  OrderRequest,
  SHIPPING_FLAT_RATE,
} from './models';
import { ProductsStore } from './products.store';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly store = inject(ProductsStore);
  readonly base = environment.apiUrl;

  sendContact(message: ContactMessage): Observable<{ id: number }> {
    if (environment.demo) return of({ id: 0 }).pipe(delay(400));
    return this.http.post<{ id: number }>(`${this.base}/contact`, message);
  }

  registerCustomer(data: {
    name: string;
    email: string;
    birthDate: string;
    phone: string;
  }): Observable<{ id: number; name: string; email: string }> {
    return this.http.post<{ id: number; name: string; email: string }>(`${this.base}/customers`, data);
  }

  createOrder(order: OrderRequest): Observable<Order> {
    if (environment.demo) return this.demoOrder(order);
    return this.http.post<Order>(`${this.base}/orders`, order);
  }

  /** Demo build: prices the order like the backend does, but saves nothing. */
  private demoOrder(order: OrderRequest): Observable<Order> {
    const products = this.store.products.value();
    const items = order.items.map((i) => {
      const p = products.find((x) => x.id === i.productId);
      return p && { productId: p.id, productName: p.name, unitPrice: p.price, quantity: i.quantity };
    });
    if (items.some((i) => !i)) {
      return throwError(() => new Error('Uno o más productos ya no están disponibles'));
    }
    const lines = items as Order['items'];
    const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
    const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT_RATE;
    return of<Order>({
      code: 'DEMO-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      customerName: order.customerName,
      status: 'demo',
      subtotal,
      shipping,
      total: subtotal + shipping,
      createdAt: new Date().toISOString(),
      items: lines,
    }).pipe(delay(500));
  }
}

/** Turns an API error into a sentence the customer can act on. */
export function errorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'No pudimos conectar con la tienda. Revisa tu conexión e inténtalo de nuevo.';
    }
    const message = error.error?.message;
    if (typeof message === 'string') return message;
    if (Array.isArray(message)) return 'Revisa los datos del formulario e inténtalo de nuevo.';
  }
  if (error instanceof Error && error.message) return error.message;
  return 'Algo salió mal de nuestro lado. Inténtalo de nuevo en unos minutos.';
}
