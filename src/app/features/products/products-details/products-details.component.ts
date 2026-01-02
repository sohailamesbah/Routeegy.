import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../services/products.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { RelatedProductsComponent } from "../components/related-products/related-products.component";
import { ViewportScroller } from '@angular/common';
import { CartServices } from '../../cart/services/cart-services';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpErrorResponse } from '@angular/common/http';
import { ICartResponse } from '../../cart/interfaces/ICartResponse';
import { WishlistServiceService } from '../../wishlist/services/wishlist-service.service';

@Component({
  selector: 'app-products-details',
  imports: [LoadingSpinnerComponent, RelatedProductsComponent],
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.css',
})
export class ProductsDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  public readonly productsService = inject(ProductsService);
  public readonly viewportScroller = inject(ViewportScroller);
   public readonly cartServices = inject(CartServices);
    public readonly toastrService = inject(ToastrService);
    private readonly ngxSpinnerService = inject (NgxSpinnerService) ;
    private readonly wishlistService = inject (WishlistServiceService) ;


  productId!: string;
  isLoading = false;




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
  this.toastrService.success('product added successfully! <i class="fas fa-heart"></i>',
    undefined , {enableHtml:true}

  );

  this.ngxSpinnerService.hide('atom')
}



handleErrorResponse() : void{
  this.toastrService.error('faild to add product!' );
    this.ngxSpinnerService.hide('atom');


}





toggleWishlist(product: any) {
    if (this.wishlistService.isInWishlist(product._id)) {
      this.wishlistService.removeFromWishlist(product._id);
    } else {
      this.wishlistService.addToWishlist(product);
    }
  }

  isInWishlist(product: any): boolean {
    return this.wishlistService.isInWishlist(product._id);
  }












  constructor() {
    
    this.activatedRoute.paramMap.subscribe({
      next:(params) =>{
        this.productId = params.get('id')!;
        this.getProductById();
        this.viewportScroller.scrollToPosition([0,0] , {behavior: 'smooth'}) ;
      }
    })

  }

  

  getProductById(): void {
    this.productsService.getProductById(this.productId);
  }

















}

