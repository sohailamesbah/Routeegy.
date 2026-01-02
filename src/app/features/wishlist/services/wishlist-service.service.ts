import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { allProducts } from '../../home/interfaces/IALLProductsResponse';

@Injectable({
  providedIn: 'root',
})
export class WishlistServiceService {
  private readonly platformId = inject(PLATFORM_ID);
  
  private wishlistItems: allProducts[] = [];
  public wishlist$ = new BehaviorSubject<allProducts[]>([]);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('wishlist');
      if (saved) {
        this.wishlistItems = JSON.parse(saved);
        this.wishlist$.next(this.wishlistItems);
      }
    }
  }

  private saveToStorage() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
    }
  }

  addToWishlist(product: allProducts) {
    const exists = this.wishlistItems.find(p => p._id === product._id);
    if (!exists) {
      this.wishlistItems.push(product);
      this.wishlist$.next([...this.wishlistItems]); 
      this.saveToStorage(); 
    }
  }

  removeFromWishlist(productId: string) {
    this.wishlistItems = this.wishlistItems.filter(p => p._id !== productId);
    this.wishlist$.next([...this.wishlistItems]);
    this.saveToStorage(); 
  }

  isInWishlist(productId: string): boolean {
    return this.wishlistItems.some(p => p._id === productId);
  }

  clearWishlist() {
    this.wishlistItems = [];
    this.wishlist$.next([]);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('wishlist');
    }
  }
}