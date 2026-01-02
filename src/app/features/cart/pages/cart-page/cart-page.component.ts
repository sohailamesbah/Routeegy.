import { Component, inject, OnInit } from '@angular/core';
import { basehttp } from '../../../../core/utilities/base-http.services';
import { CartServices } from '../../services/cart-services';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { RouterLink } from "@angular/router";
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-page',
  imports: [LoadingSpinnerComponent, RouterLink, CurrencyPipe ],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css',
})
export class CartPageComponent implements OnInit {

public readonly cartServices = inject(CartServices)


ngOnInit(): void {
  this.getCart()
}



getCart():void{
  this.cartServices.getCart()
}


updateProductCount(count: number , prodId:string): void{
  this.cartServices.updateCart(count, prodId)

}

deleteProduct(productId:string): void{
  this.cartServices.deleteCartProduct(productId)

}


clearCart(){
  this.cartServices.clearCart()
}


}
