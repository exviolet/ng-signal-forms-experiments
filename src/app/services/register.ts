import { Injectable } from '@angular/core';
import { RegisterFormModel } from '../auth/register/register';
import { delay, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {
  register(registerFormModel: RegisterFormModel) {
    return of(true).pipe(delay(4000));
  }
}
