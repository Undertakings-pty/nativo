import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ContactMessage, Order, OrderRequest } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  readonly base = environment.apiUrl;

  sendContact(message: ContactMessage) {
    return this.http.post<{ id: number }>(`${this.base}/contact`, message);
  }

  createOrder(order: OrderRequest) {
    return this.http.post<Order>(`${this.base}/orders`, order);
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
  return 'Algo salió mal de nuestro lado. Inténtalo de nuevo en unos minutos.';
}
