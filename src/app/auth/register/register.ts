import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatError } from '@angular/material/form-field';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/select';
import { customError, Field, form, submit } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { registerFormSchema } from './register.schema';
import { firstValueFrom } from 'rxjs';
import { RegisterService } from '../../services/register';

export interface RegisterFormModel {
  email: string;
  password: string;
  confirmPassword: string;
  country: string;
  state: string;
}

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    MatButtonModule,
    MatCard,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatError,
    MatSelect,
    MatOption,
    JsonPipe,
    Field,
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private registerService = inject(RegisterService);
  formModel = signal<RegisterFormModel>({
    email: '',
    password: '',
    confirmPassword: '',
    country: '',
    state: '',
  });

  registrationForm = form<RegisterFormModel>(this.formModel, registerFormSchema);

  submitForm(event: Event) {
    event.preventDefault();

    submit(this.registrationForm, async (form) => {
      try {
        await firstValueFrom(this.registerService.register(form().value()));

        this.formModel.set({
          email: '',
          password: '',
          confirmPassword: '',
          country: '',
          state: '',
        });
        return undefined;
      } catch (error) {
        return customError({
          message: 'An unexpected error occurred. Please try again later.',
        });
      }
    });
  }
}
