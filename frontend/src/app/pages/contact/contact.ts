import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { ApiService, errorMessage } from '../../core/api.service';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly api = inject(ApiService);
  protected readonly demo = environment.demo;

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    phone: ['', [Validators.maxLength(40)]],
    subject: ['Pregunta sobre un producto', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(4000)]],
  });

  protected readonly subjects = [
    'Pregunta sobre un producto',
    'Estado de mi pedido',
    'Devoluciones',
    'Ventas al por mayor',
    'Otro',
  ];

  protected readonly sending = signal(false);
  protected readonly sent = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly submitted = signal(false);

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected submit() {
    this.submitted.set(true);
    this.error.set(null);
    if (this.form.invalid) {
      const first = Object.keys(this.form.controls).find(
        (k) => this.form.controls[k as keyof typeof this.form.controls].invalid,
      );
      if (first) document.getElementById(`c-${first}`)?.focus();
      return;
    }
    this.sending.set(true);
    const value = this.form.getRawValue();
    this.api.sendContact({ ...value, phone: value.phone || undefined }).subscribe({
      next: () => {
        this.sending.set(false);
        this.sent.set(true);
        this.form.reset();
        this.submitted.set(false);
      },
      error: (err) => {
        this.sending.set(false);
        this.error.set(errorMessage(err));
      },
    });
  }

  protected writeAnother() {
    this.sent.set(false);
  }
}
