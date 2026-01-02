import { Component, inject, OnInit } from '@angular/core';
import { CardProductsComponent } from '../card-products/card-products.component';
import { SectionHeaderComponent } from '../../../shared/components/section-header/section-header.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import {NgxPaginationModule} from 'ngx-pagination'; 
import { ActivatedRoute, Router } from '@angular/router';


import { ProductsService } from '../services/products.service';
import { ViewportScroller } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextUpperCasePipe } from '../../../shared/pipes/text-uppercase.pipe';
import { TextLowercasePipe } from '../../../shared/pipes/text-lowercase-pipe';
import { FilterPipe } from '../../../shared/pipes/filter.pipe';

@Component({
  selector: 'app-products-pages',
  imports: [CardProductsComponent , SectionHeaderComponent , LoadingSpinnerComponent, NgxPaginationModule , FormsModule , FilterPipe],
  templateUrl: './products-pages.component.html',
  styleUrl: './products-pages.component.css',
})
export class ProductsPagesComponent  {  
public readonly productsService = inject(ProductsService);
public readonly router = inject(Router);
public readonly activatedRoute = inject(ActivatedRoute);
public readonly viewportScroller  = inject(ViewportScroller);


page =1;
limit = 8;
searchText = ''

constructor() {
    const urlPage = this.activatedRoute.snapshot.queryParamMap.get('page');
    this.page = urlPage ? Number(urlPage) : 1;
  }

  ngOnInit(): void {
  this.getAllProducts(); 
}

getAllProducts(): void {
  this.productsService.getAllProducts(); 
}

pageChanged($event: number): void {
  this.page = $event;
  this.viewportScroller.scrollToPosition([0, 0], { behavior: "smooth" });
  this.router.navigate([], { queryParams: { page: this.page } });
}



}
