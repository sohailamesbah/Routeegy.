import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { WishlistServiceService } from '../../services/wishlist-service.service';
import { CardProductsComponent } from '../../../products/card-products/card-products.component';
import { allProducts } from '../../../home/interfaces/IALLProductsResponse';
import { WishlistCardComponent } from "../../wishlist-card/wishlist-card/wishlist-card.component";
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wishlist-page',
  standalone: true,
  imports: [CommonModule, CardProductsComponent, WishlistCardComponent , LoadingSpinnerComponent , RouterLink],
  templateUrl: './wishlist-page.component.html',
  styleUrls: ['./wishlist-page.component.css']
})
export class WishlistPageComponent implements OnInit {
  wishlist$!: Observable<allProducts[]>;

  constructor(private wishlistService: WishlistServiceService) {}

  ngOnInit(): void {
    this.wishlist$ = this.wishlistService.wishlist$;
  }

  trackById(index: number, item: allProducts) {
    return item._id;
  }
}
