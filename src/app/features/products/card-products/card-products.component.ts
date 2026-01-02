import { Component, inject, Input } from '@angular/core';
import { allProducts } from '../../home/interfaces/IALLProductsResponse';
import { RouterLink } from '@angular/router';
import { CartServices } from '../../cart/services/cart-services';
import { ToastrService } from 'ngx-toastr';
import { error } from 'console';
import { HttpErrorResponse } from '@angular/common/http';
import { ICartResponse } from '../../cart/interfaces/ICartResponse';
import { NgxSpinnerService } from 'ngx-spinner';
import { ImagePlaceholderDirective } from '../../../shared/directives/image-placeholder.directive';
import { WishlistServiceService } from '../../wishlist/services/wishlist-service.service';

@Component({
  selector: 'app-card-products',
  imports: [RouterLink , ImagePlaceholderDirective],
  templateUrl: './card-products.component.html',
  styleUrl: './card-products.component.css',
})
export class CardProductsComponent {
  public readonly cartServices = inject(CartServices);
  public readonly toastrService = inject(ToastrService);
  private readonly ngxSpinnerService = inject (NgxSpinnerService) ;
  public readonly wishlistService = inject(WishlistServiceService);


  isLoading = false;

@Input({required:true}) prod!:allProducts

addToCart(productId:string):void{
    this.isLoading = true
    this.ngxSpinnerService.show('atom')

this.cartServices.addToCart(productId).subscribe({
    next: (response) =>{
      this.handleSuccessResponse(response)

    },
    error : (error: HttpErrorResponse) =>{
      this.handleErrorResponse()
    },

  })
}




handleSuccessResponse(response: ICartResponse) : void{
this.cartServices.numOfCartItems.next(response.numOfCartItems)
  this.isLoading = false;
  this.toastrService.success('product added successfully <i class="fas fa-heart"></i>',
    undefined , {enableHtml:true}

  );

  this.ngxSpinnerService.hide('atom')
}



handleErrorResponse() : void{
  this.toastrService.error('faild to add product!' );
    this.ngxSpinnerService.hide('atom');


}



toggleWishlist(product: allProducts) {
  try {
    
    if (this.wishlistService.isInWishlist(product._id)) {
      this.wishlistService.removeFromWishlist(product._id);
      this.toastrService.warning('Product Removed from Wishlist');


    } else {
      this.wishlistService.addToWishlist(product);
      this.toastrService.success('Product Added to Wishlist ');


    }


  } catch (err) {
    console.error('Wishlist Error:', err);
    this.toastrService.error('Something went wrong with the Wishlist!');
  }







  
}





  

  isInWishlist(product: allProducts) {
    return this.wishlistService.isInWishlist(product._id);
  }






















}
