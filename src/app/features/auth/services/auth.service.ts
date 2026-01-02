import { inject, Injectable } from '@angular/core';
import { basehttp } from '../../../core/utilities/base-http.services';
import { APP_APIS } from '../../../core/constants/app-apis';
import { IAuthResponse } from '../interfaces/IAuthResponse';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { STORED_KEYS } from '../../../core/constants/StoredKeys';
import { Observable } from 'rxjs'; 
@Injectable({
  providedIn: 'root',
})
export class AuthService extends basehttp {

  private readonly router = inject(Router);

  login(userData: {}) {
    return this.http.post<IAuthResponse>(APP_APIS.AUTH.login, userData);
  }

  signup(userData: {}) {
    return this.http.post(APP_APIS.AUTH.signup, userData);
  }

  forgetPassword(userEmail: object): Observable<any> {
  return this.http.post(APP_APIS.AUTH.forgotPassword, userEmail);
}
  verifyResetCode(resetCode: string): Observable<any> {
    return this.http.post(APP_APIS.AUTH.verifyResetCode, { resetCode });
  }

  resetPassword(userData: any): Observable<any> {
    return this.http.put(APP_APIS.AUTH.resetPassword, userData);
  }

  logOut() {
    localStorage.removeItem(STORED_KEYS.USER_TOKEN);
    this.router.navigateByUrl('/login');
}

  decodeToken(token: string): boolean | void {
    try {
      const userId = (jwtDecode(token) as { id: string })?.id;
      localStorage.setItem(STORED_KEYS.USER_ID, userId);
      return true;
    } catch {
      this.logOut();
    }
  }
}