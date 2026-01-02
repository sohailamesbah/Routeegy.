import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { interval, take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthInputComponent } from "../auth-input/auth-input.component";
import {CookieService} from 'ngx-cookie-service';
import { STORED_KEYS } from '../../../../core/constants/StoredKeys';


@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, AuthInputComponent, RouterLink],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css',
})
export class LoginFormComponent {


//inject services
private readonly authService = inject(AuthService);
private readonly router = inject(Router);
private readonly fb = inject(FormBuilder);
private readonly cookieService = inject(CookieService);


//variable
errorMessgae= "";
succsessMessgae= "";
isLoading = false ;
redirectCounter = 5 ;
isShowPasswordd = false ;



loginForm !:FormGroup 


constructor(){
  this.initLoginForm();
}






initLoginForm(): void {
  let savedEmail = '';
  let savedPassword = '';

  if (typeof localStorage !== 'undefined') {
    savedEmail = localStorage.getItem('lastEmail') || '';
    savedPassword = localStorage.getItem('lastPassword') || '';
  }

  this.loginForm = this.fb.group({
    email: [savedEmail, [Validators.required, Validators.email]],
    password: [savedPassword, [Validators.required]],
  });
}






submitData(): void {
  if (this.isLoading) return;

  this.loginForm.markAllAsTouched();
  this.errorMessgae = "";
  this.succsessMessgae = "";

  if (this.loginForm.valid) {
    this.isLoading = true;

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        localStorage.setItem('lastEmail', this.loginForm.value.email);
        localStorage.setItem('lastPassword', this.loginForm.value.password);

        this.succsessMessgae = 'Login successfully';
        this.isLoading = false;

        const token = response.token;
        localStorage.setItem(STORED_KEYS.USER_TOKEN, token);
        this.authService.decodeToken(token);

        interval(1000)
          .pipe(take(5))
          .subscribe({
            next: () => {
              --this.redirectCounter;
              if (this.redirectCounter === 0) {
                this.router.navigateByUrl('/home');
              }
            }
          });
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessgae = error.error.message;
        this.isLoading = false;
      }
    });
  }
}



















}
