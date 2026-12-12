import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService, errorMessage } from '../../core/api.service';
import { CartService } from '../../core/cart.service';
import { Order } from '../../core/models';
import { ProductsStore } from '../../core/products.store';
import { MoneyPipe } from '../../shared/money.pipe';
import { ProductVisual } from '../../shared/product-visual';

@Component({
  selector: 'app-checkout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, MoneyPipe, ProductVisual],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  protected readonly cart = inject(CartService);
  private readonly api = inject(ApiService);
  private readonly store = inject(ProductsStore);

  protected readonly form = inject(NonNullableFormBuilder).group({
    customerName: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9 +()-]{7,20}$/)]],
    address: ['', [Validators.required, Validators.maxLength(300)]],
    city: ['', [Validators.required, Validators.maxLength(120)]],
  });

  protected readonly submitted = signal(false);
  protected readonly placing = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly order = signal<Order | null>(null);

  protected readonly errors: Record<string, string> = {
    customerName: 'Escribe el nombre de quien recibe.',
    email: 'Escribe un correo válido para enviarte la confirmación.',
    phone: 'Escribe un teléfono de 7 u 8 dígitos, por ejemplo 6123-4567.',
    address: 'Escribe calle, casa o edificio y corregimiento.',
    city: 'Escribe la ciudad y la provincia.',
  };

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected placeOrder() {
    this.submitted.set(true);
    this.error.set(null);
    if (this.form.invalid) {
      const first = Object.keys(this.form.controls).find(
        (k) => this.form.controls[k as keyof typeof this.form.controls].invalid,
      );
      if (first) document.getElementById(`o-${first}`)?.focus();
      return;
    }
    this.placing.set(true);
    this.api
      .createOrder({
        ...this.form.getRawValue(),
        items: this.cart.lines().map((l) => ({ productId: l.productId, quantity: l.quantity })),
      })
      .subscribe({
        next: (order) => {
          this.placing.set(false);
          this.order.set(order);
          this.cart.clear();
          this.store.products.reload(); // stock changed
          window.scrollTo({ top: 0 });
        },
        error: (err) => {
          this.placing.set(false);
          this.error.set(errorMessage(err));
        },
      });
  }
}
