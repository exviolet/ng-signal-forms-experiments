import { Injectable } from '@angular/core';
import { FeedbackFormModel } from '../auth/feedback/feedback';
import { delay, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FeedbackService {
  feedback(feedbackFormModel: FeedbackFormModel) {
    return of(true).pipe(delay(4000));
  }
}
