import {  Injectable, signal, Signal } from '@angular/core';
import { allProducts, IAllProductsResponse } from '../../home/interfaces/IALLProductsResponse';
import { basehttp } from '../../../core/utilities/base-http.services';
import { APP_APIS } from '../../../core/constants/app-apis';

@Injectable({
  providedIn: 'root',
})
export class ProductsService extends basehttp {

  allProducts = signal<allProducts[] | null>(null);
  totalProducts = 0;
  productDetails!: allProducts;

  getAllProducts(): void {
    this.http
      .get<IAllProductsResponse>(APP_APIS.PRODUCT.allProducts + `?limit=50`)
      .subscribe({
        next: (response) => {
          this.allProducts.set(response.data);
          this.totalProducts = response.results;
        },
      });
  }

  getProductById(productId: string) {
    return this.http.get<{ data: allProducts }>(APP_APIS.PRODUCT.allProducts + `/${productId}`)
      .subscribe({
        next: (response) => {
          this.productDetails = response.data;
        },
      });
  }
} 




  