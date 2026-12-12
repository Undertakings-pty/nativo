import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Observable, of, delay, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiService } from './api.service';

export interface Account {
  name: string;
  email: string;
}

export interface Registration {
  name: string;
  email: string;
  birthDate: string;
  phone: string;
}

const STORAGE_KEY = 'nativo.account.v1';

/**
 * The customer registered on this device. There is no sign-in yet: the account
 * is remembered locally after registering, and "Cerrar sesión" forgets it.
 */
@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly api = inject(ApiService);

  readonly account = signal<Account | null>(this.restore());
  readonly firstName = computed(() => this.account()?.name.trim().split(/\s+/)[0] ?? '');

  constructor() {
    effect(() => {
      try {
        const account = this.account();
        if (account) localStorage.setItem(STORAGE_KEY, JSON.stringify(account));
        else localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Storage unavailable: the account lasts for this visit only.
      }
    });
  }

  register(data: Registration): Observable<Account> {
    const request: Observable<Account> = environment.demo
      ? of({ name: data.name.trim(), email: data.email.trim().toLowerCase() }).pipe(delay(400))
      : this.api.registerCustomer(data).pipe(map(({ name, email }) => ({ name, email })));
    return request.pipe(tap((account) => this.account.set(account)));
  }

  signOut() {
    this.account.set(null);
  }

  private restore(): Account | null {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
      return parsed && typeof parsed.name === 'string' ? parsed : null;
    } catch {
      return null;
    }
  }
}
