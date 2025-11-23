import { Injectable } from '@angular/core';
import { LoginFormModel } from '../auth/login/login';
import { delay, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  login(loginFormModel: LoginFormModel) {
    return of(true).pipe(delay(4000));
  }
}
