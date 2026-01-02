import { Component, OnInit , inject} from '@angular/core';
import { CategoriesService } from '../../services/categories.service';
import { SectionHeaderComponent } from "../../../../shared/components/section-header/section-header.component";
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { IAllSubcategoriesResponse } from '../../subcategories/interfaces/IAllSubcategoriesResponse';
import { Subcategory } from '../../../cart/interfaces/ICartResponse';

@Component({
  selector: 'app-categories-page',
  imports: [SectionHeaderComponent , LoadingSpinnerComponent],
  templateUrl: './categories-page.component.html',
  styleUrl: './categories-page.component.css',
})
export class CategoriesPageComponent implements OnInit {
public readonly categoriesService = inject(CategoriesService)

subCategories: Subcategory[] = []; 
  selectedCategoryName: string = '';
  isSubLoading: boolean = false;

ngOnInit(): void {
  this.getAllCategories()
}

getAllCategories() : void{
this.categoriesService.getAllCategories()
}



showSubCategories(id: string, name: string): void {
    this.selectedCategoryName = name;
    this.isSubLoading = true;
    this.subCategories = []; 

    this.categoriesService.getSubCategories(id).subscribe({
      next: (response) => {
        this.subCategories = response.data; 
        this.isSubLoading = false;
      },
      error: () => this.isSubLoading = false
    });
  }










}
