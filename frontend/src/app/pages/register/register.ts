import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AccountService } from '../../core/account.service';
import { errorMessage } from '../../core/api.service';

const today = () => new Date().toISOString().slice(0, 10);

/** A real calendar date, not in the future, at most 120 years ago. */
function birthDateValidator(control: AbstractControl<string>): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;
  const date = new Date(`${value}T00:00:00Z`);
  const oldest = new Date();
  oldest.setUTCFullYear(oldest.getUTCFullYear() - 120);
  const valid =
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value &&
    value <= today() &&
    date >= oldest;
  return valid ? null : { birthDate: true };
}

@Component({
  selector: 'app-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  protected readonly account = inject(AccountService);
  protected readonly maxDate = today();

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    birthDate: ['', [Validators.required, birthDateValidator]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9 +()-]{7,20}$/)]],
  });

  protected readonly errors: Record<string, string> = {
    name: 'Escribe tu nombre.',
    email: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    birthDate: 'Elige una fecha de nacimiento válida.',
    phone: 'Escribe un teléfono de 7 u 8 dígitos, por ejemplo 6123-4567.',
  };

  protected readonly submitted = signal(false);
  protected readonly sending = signal(false);
  protected readonly error = signal<string | null>(null);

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
      if (first) document.getElementById(`r-${first}`)?.focus();
      return;
    }
    this.sending.set(true);
    this.account.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.sending.set(false);
        this.form.reset();
        this.submitted.set(false);
        window.scrollTo({ top: 0 });
      },
      error: (err) => {
        this.sending.set(false);
        this.error.set(errorMessage(err));
      },
    });
  }
}
