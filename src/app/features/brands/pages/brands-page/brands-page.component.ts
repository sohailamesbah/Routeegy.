import { Component, inject } from '@angular/core';
import { BrandsService } from '../../services/brands.service';
import { SectionHeaderComponent } from "../../../../shared/components/section-header/section-header.component";
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { allBrands } from '../../interfaces/IAllBrandsResponse';

@Component({
  selector: 'app-brands-page',
  standalone: true, 
  imports: [SectionHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './brands-page.component.html',
  styleUrl: './brands-page.component.css',
})
export class BrandsPageComponent {
  public readonly brandsService = inject(BrandsService);
  
  selectedBrand: allBrands | null = null;
  isModalLoading = false;

  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands(): void {
    this.brandsService.getAllBrands();
  }

  openBrandDetails(brand: allBrands): void {
    this.isModalLoading = true;
    
    setTimeout(() => {
      this.selectedBrand = brand;
      this.isModalLoading = false;
    }, 800); 
  }

  closeModal(): void {
    this.selectedBrand = null;
  }
}