import { Component, inject, signal } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { customError, email, Field, form, required, schema, submit } from '@angular/forms/signals';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatError } from '@angular/material/form-field';
import { JsonPipe } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { LoginService } from '../../services/login';
import { RouterLink } from '@angular/router';

export interface LoginFormModel {
  email: string;
  password: string;
}

export const loginFormSchema = schema<LoginFormModel>((rootPath) => {
  required(rootPath.email, {
    message: 'Email is required.',
  });
  email(rootPath.email, {
    message: 'Please enter a valid email address.',
  });
  required(rootPath.password, {
    message: 'Password is required.',
  });
});

@Component({
  selector: 'app-login',
  imports: [
    MatCard,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatError,
    Field,
    JsonPipe,
    RouterLink,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private loginService = inject(LoginService);
  loginModel = signal<LoginFormModel>({
    email: '',
    password: '',
  });

  loginForm = form<LoginFormModel>(this.loginModel, loginFormSchema);

  resetForm() {
    this.loginModel.set({
      email: '',
      password: '',
    });
  }

  submitForm(event: Event) {
    event.preventDefault();

    submit(this.loginForm, async (form) => {
      try {
        await firstValueFrom(this.loginService.login(form().value()));

        this.loginModel.set({
          email: '',
          password: '',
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
