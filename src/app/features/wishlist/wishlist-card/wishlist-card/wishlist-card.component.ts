import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { CartServices } from '../../../cart/services/cart-services';
import { WishlistServiceService } from '../../services/wishlist-service.service';
import { allProducts } from '../../../home/interfaces/IALLProductsResponse';

@Component({
  selector: 'app-wishlist-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist-card.component.html',
  styleUrls: ['./wishlist-card.component.css']
})
export class WishlistCardComponent {
  @Input({ required: true }) prod!: allProducts;

  private cartService = inject(CartServices);
  private wishlistService = inject(WishlistServiceService);
  private toastr = inject(ToastrService);

  isLoading = false;

  addToCart(productId: string) {
    this.isLoading = true;
    this.cartService.addToCart(productId).subscribe({
      next: (res) => {
        this.toastr.success('Product added to cart !');
        this.isLoading = false;
      },
      error: () => {
        this.toastr.error('Failed to add product !');
        this.isLoading = false;
      }
    });
  }

  removeFromWishlist(productId: string) {
    this.wishlistService.removeFromWishlist(productId);
    this.toastr.info('Product removed from wishlist');
  }
}
