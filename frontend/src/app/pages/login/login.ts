import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

/**
 * Sign-in screen. Accounts are not built yet: the form validates and then
 * tells the customer that sign-in is coming, without calling the API.
 */
@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="container page">
      <div class="card">
        <h1>Acceder</h1>
        <p class="lede">Entra a tu cuenta para ver tus pedidos y comprar más rápido.</p>

        @if (notice()) {
          <p class="form-status" role="status">
            Las cuentas de cliente estarán disponibles pronto. Mientras tanto puedes comprar sin cuenta.
          </p>
          <a routerLink="/productos" class="btn btn-primary">Ver productos</a>
        } @else {
          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="field">
              <label for="l-email">Correo</label>
              <input id="l-email" type="email" formControlName="email" autocomplete="email"
                [attr.aria-invalid]="showError('email')" aria-describedby="le-email" />
              @if (showError('email')) {
                <span class="error" id="le-email">Escribe un correo válido, por ejemplo nombre&#64;correo.com.</span>
              }
            </div>
            <div class="field">
              <label for="l-password">Contraseña</label>
              <input id="l-password" type="password" formControlName="password" autocomplete="current-password"
                [attr.aria-invalid]="showError('password')" aria-describedby="le-password" />
              @if (showError('password')) {
                <span class="error" id="le-password">Escribe tu contraseña.</span>
              }
            </div>
            <button type="submit" class="btn btn-primary btn-block">Acceder</button>
            <p class="small muted">¿Todavía no tienes cuenta? Podrás crearla en tu próxima compra.</p>
          </form>
        }
      </div>
    </section>
  `,
  styles: `
    .page {
      padding-top: clamp(3rem, 7vw, 5.5rem);
    }
    .card {
      display: grid;
      gap: 1.25rem;
      max-width: 460px;
    }
    .lede {
      margin-bottom: 0.75rem;
    }
    form {
      display: grid;
      gap: 1.25rem;
    }
    .muted {
      color: var(--musgo);
    }
    .btn {
      justify-self: start;
    }
    .btn-block {
      justify-self: stretch;
    }
  `,
})
export class Login {
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });
  protected readonly submitted = signal(false);
  protected readonly notice = signal(false);

  protected showError(name: 'email' | 'password'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected submit() {
    this.submitted.set(true);
    if (this.form.invalid) {
      document.getElementById(this.form.controls.email.invalid ? 'l-email' : 'l-password')?.focus();
      return;
    }
    this.notice.set(true);
  }
}
