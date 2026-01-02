import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import { OnInit } from '@angular/core';
import { inject } from '@angular/core';
import { allProducts, IAllProductsResponse } from '../../interfaces/IALLProductsResponse';
import { CardProductsComponent } from '../../../products/card-products/card-products.component';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { ProductsService } from '../../../products/services/products.service';
import { FilterPipe } from '../../../../shared/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-home-products',
  imports: [CardProductsComponent, SectionHeaderComponent , LoadingSpinnerComponent , SlicePipe , FilterPipe, FormsModule],
  templateUrl: './home-products.component.html',
  styleUrl: './home-products.component.css',
})
export class HomeProductsComponent implements OnInit {
@Input() searchText: string = '';

public readonly productsService  = inject(ProductsService)
  
  ngOnInit(): void {
    this.getAllProducts()
  }
  
  
  getAllProducts():void{
    this.productsService.getAllProducts()
  }
  
}
