import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-payment-page',
  imports: [ReactiveFormsModule],
  templateUrl: './payment-page.component.html',
  styleUrl: './payment-page.component.css',
})
export class PaymentPageComponent {

private readonly fb = inject(FormBuilder)
private readonly paymentService = inject(PaymentService)
private readonly activatedRoute = inject(ActivatedRoute)


// variables

 userInfoForm! : FormGroup
 selectedMethod: 'cash' | 'online' = 'cash'
 cartId! : string 










constructor(){
  this.inituserInfoForm();
  this.getCartId();

}



getCartId() : void{
 this.cartId =  this.activatedRoute.snapshot.paramMap.get('cartId') as string
}






sendUserInfo() : void{
  switch(this.selectedMethod){

  case 'cash':{
this.payCashOrder()
break ;
  }


case 'online':{
this.payOnlineOrder()
break ;
  }



  }
  
}







payCashOrder() : void{

this.paymentService.cashPayment(this.userInfoForm.value , this.cartId)
  
}



payOnlineOrder() : void{
this.paymentService.onlinePayment(this.userInfoForm.value , this.cartId)


  
}




inituserInfoForm(): void {
  this.userInfoForm = this.fb.group({
    details: [null, [Validators.required]], 
    phone: [null, [
      Validators.required, 
      Validators.pattern(/^01[0125][0-9]{8}$/)
    ]],
    city: [null, [Validators.required]],
  });
}








}
