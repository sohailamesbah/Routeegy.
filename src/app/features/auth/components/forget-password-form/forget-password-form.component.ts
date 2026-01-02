import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { AuthInputComponent } from "../auth-input/auth-input.component";
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-forget-password-form',
  standalone: true,
  imports: [ReactiveFormsModule, AuthInputComponent],
  templateUrl: './forget-password-form.component.html',
})
export class ForgetPasswordFormComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  forgetForm!: FormGroup;
  step = 1; 
  isLoading = false;
  errorMessgae = "";
  successMessage = "";
  btnText = "Send Verify Code";

  constructor() {
    this.initForm();
  }

  initForm(): void {
    this.forgetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      resetCode: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/)]]
    });
  }

  submitStep(): void {
    if (this.step === 1) this.verifyEmail();
    else if (this.step === 2) this.verifyCode();
    else if (this.step === 3) this.resetPassword();
  }

 verifyEmail(): void {
  if (this.forgetForm.get('email')?.valid) {
    this.isLoading = true;
    
    // الحل هنا: نبعت الإيميل جوه Object زي ما السيرفس مستنية
    const emailObj = { email: this.forgetForm.value.email };
    
    this.authService.forgetPassword(emailObj).subscribe({
      next: (res: { message: string; statusMsg?: string }) => {
        this.successMessage = res.message;
        this.step = 2;
        this.btnText = "Verify Code";
        this.isLoading = false;
        this.errorMessgae = "";
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessgae = err.error.message;
        this.isLoading = false;
      }
    });
  }
}

  verifyCode(): void {
    this.isLoading = true;
    this.authService.verifyResetCode(this.forgetForm.value.resetCode).subscribe({
      next: (res: { status: string }) => {
        this.step = 3;
        this.btnText = "Reset Password";
        this.isLoading = false;
        this.errorMessgae = "";
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessgae = err.error.message;
        this.isLoading = false;
      }
    });
  }

  resetPassword(): void {
  if (this.forgetForm.invalid) return;
  
  this.isLoading = true;
  
  const resetData = {
    email: this.forgetForm.value.email,
    newPassword: this.forgetForm.value.newPassword
  };

  this.authService.resetPassword(resetData).subscribe({
    next: (res: any) => {
      this.successMessage = "Success! Redirecting to login...";
      this.errorMessgae = "";
      setTimeout(() => this.router.navigateByUrl('/login'), 2000);
    },
    error: (err: HttpErrorResponse) => {
      this.errorMessgae = err.error.message;
      this.isLoading = false;
    }
  });
}
}