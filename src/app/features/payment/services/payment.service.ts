import { inject, Injectable } from "@angular/core";
import { basehttp } from "../../../core/utilities/base-http.services";
import { APP_APIS } from "../../../core/constants/app-apis";
import { HttpParams } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import { Router } from "@angular/router";
import { CartServices } from "../../cart/services/cart-services";


export interface session {
  url : string ;
  success_url : string ;
  cancel_url : string ;

}


export interface IOnlinePaymentResponse {
  status : string;
  session : session;

}










@Injectable({
    providedIn : 'root'
})

export class PaymentService extends basehttp {

private readonly router = inject(Router)
private readonly cartServices = inject(CartServices)








cashPayment(userDetails: {}, cartId: string) {
  this.http.post(`${APP_APIS.payment.cash}/${cartId}`, {
    shippingAddress: userDetails
  }).subscribe({
    next: response => {
      console.log(response);
      this.router.navigateByUrl('/allorders')
      this.cartServices.numOfCartItems.next(0)
    }
  });
}




onlinePayment(userDetails: {}, cartId: string) {

  const param = new HttpParams().append('url', environment.appUrl);

  this.http.post<IOnlinePaymentResponse>(`${APP_APIS.payment.online}/${cartId}`, {
    shippingAddress: userDetails
  }, {
    params: param
  }).subscribe({
    next: response => {
      console.log(response);
      window.location.assign(response.session.url)
    }
  });
}





}