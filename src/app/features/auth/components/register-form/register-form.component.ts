import { Component , inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormControlDirective, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {  Router } from '@angular/router';
import { SvgIconComponent } from 'angular-svg-icon';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { interval, take } from 'rxjs';
import { AuthInputComponent } from "../auth-input/auth-input.component";

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule, AuthInputComponent],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.css',
})
export class RegisterFormComponent {
//inject services
private readonly authService = inject(AuthService);
private readonly router = inject(Router);
private readonly fb = inject(FormBuilder);


//variable
errorMessgae= "";
successMessage = "";
isLoading = false ;
redirectCounter = 5 ;
isShowPasswordd = false ;




registerForm !: FormGroup

constructor(){
  this.initRegisterForm()
}



initRegisterForm() : void{
  this.registerForm = this.fb.group({

name : ['', [Validators.required, Validators.minLength(5) , Validators.maxLength(20)]],
email : ['', [Validators.required, Validators.email]],
password : ['', [
    Validators.required,
    Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/),
  ]],
rePassword : ['', [
    Validators.required,
    Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/),
  ]],
phone : ['', [
    Validators.required,
    Validators.pattern(/^01[0125][0-9]{8}$/),
  ]],


} , { Validators: this.passwordMissMatch }
);



}





passwordMissMatch(registerForm:AbstractControl){
const password = registerForm.get('password')?.value
const rePassword = registerForm.get('rePassword')?.value

if(password === rePassword){

return null


} else {

return {passwordMissMatch : true}

}



}




submitData(): void {


if(this.isLoading) return ;


  this.registerForm.markAllAsTouched();
  this.errorMessgae = "";
  this.successMessage = "";


  if(this.registerForm.valid){
   this.isLoading =true;


    this.authService.signup(this.registerForm.value).subscribe({
      next:(response) =>{

      this.successMessage = 'account created successfuly !'
         this.isLoading = false;


       interval(1000).pipe(take(5)).subscribe(() =>{
        --this.redirectCounter;
        if(this.redirectCounter === 0)this.router.navigateByUrl('/login');

        
       });


      },

       error: (error:HttpErrorResponse)=>{

       this.errorMessgae = error.error.message
          this.isLoading =false ;


       }





    })
  }






}



  

}
