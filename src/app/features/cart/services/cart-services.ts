import { Injectable } from '@angular/core';
import { basehttp } from '../../../core/utilities/base-http.services';
import { APP_APIS } from '../../../core/constants/app-apis';
import { STORED_KEYS } from '../../../core/constants/StoredKeys';
import { CartDetails, ICartResponse } from '../interfaces/ICartResponse';
import { response } from 'express';
import { BehaviorSubject } from 'rxjs';
import { error } from 'console';


@Injectable({
  providedIn: 'root',
})
export class CartServices extends basehttp {
  

userCart! : CartDetails ;
numOfCartItems= new BehaviorSubject<number>(0);



  getCart(){
    this.http.get<ICartResponse>(APP_APIS.CART.data , ).subscribe({
      next: (response) =>{
        this.userCart = response.data;
        this.numOfCartItems.next(response.numOfCartItems);
      }, error: error =>{
        
      }
    })
  }



addToCart(productId:string){
   return this.http.post<ICartResponse>(APP_APIS.CART.data ,{
    productId:productId,
    
  },)
  
  

}



updateCart(count: number, productId: string) {
  this.http.put<ICartResponse>(
    `${APP_APIS.CART.data}/${productId}`,
    {
      count: count
    },
    
  ).subscribe({
    next: response => {
      this.userCart = response.data;
    }
  });
}


deleteCartProduct(productId:string){
this.http.delete<ICartResponse>(
    `${APP_APIS.CART.data}/${productId}`,

    



  )
  .subscribe({
      next: response => {
      this.userCart = response.data;
    }

    })





}



clearCart() {
  this.http.delete(
    APP_APIS.CART.data,
    
).subscribe({
      next: response => {
      this.userCart.products = [];
    }

    })}

  



}