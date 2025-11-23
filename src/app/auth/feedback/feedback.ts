import { Component, inject, signal } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { customError, email, Field, form, required, schema, submit } from '@angular/forms/signals';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatError } from '@angular/material/form-field';
import { JsonPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FeedbackService } from '../../services/feedback';
import { firstValueFrom } from 'rxjs';

export interface FeedbackFormModel {
  fullName: string;
  email: string;
  message: string;
}

export const feedbackFormSchema = schema<FeedbackFormModel>((rootPath) => {
  required(rootPath.fullName, {
    message: 'Fullname is required.',
  });
  required(rootPath.email, {
    message: 'Email is required.',
  });
  email(rootPath.email, {
    message: 'Please enter a valid email address.',
  });
  required(rootPath.message, {
    message: 'The message cannot be empty.',
  });
});

@Component({
  selector: 'app-feedback',
  imports: [
    RouterLink,
    MatButtonModule,
    MatCard,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatError,
    Field,
    JsonPipe,
  ],
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss',
})
export class Feedback {
  private feedbackService = inject(FeedbackService);
  FeedbackModel = signal<FeedbackFormModel>({
    fullName: '',
    email: '',
    message: '',
  });

  feedbackForm = form<FeedbackFormModel>(this.FeedbackModel, feedbackFormSchema);

  submitForm(event: Event) {
    event.preventDefault();

    submit(this.feedbackForm, async (form) => {
      try {
        await firstValueFrom(this.feedbackService.feedback(form().value()));

        this.FeedbackModel.set({
          fullName: '',
          email: '',
          message: '',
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
