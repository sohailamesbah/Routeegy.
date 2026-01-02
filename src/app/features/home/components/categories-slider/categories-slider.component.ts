import { Component, inject } from '@angular/core';
import { CategoriesService } from '../../../categories/services/categories.service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { getAwlOptions } from '../../../../core/utilities/owl-option-services';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-categories-slider',
  imports: [CarouselModule],
  templateUrl: './categories-slider.component.html',
  styleUrl: './categories-slider.component.css',
})
export class CategoriesSliderComponent {
public readonly categoriesService = inject(CategoriesService)
private readonly translateService = inject(TranslateService); 



ngOnInit(): void {
  this.getAllCategories();

  
}







getAllCategories() : void{
this.categoriesService.getAllCategories()
}



    




  

customOptions: OwlOptions = getAwlOptions({
  responsive: {
    0: {
      items: 1   
    },
    400: {
      items: 2   
    },
    740: {
      items: 6
    },
    940: {
      items: 8
    }
  }
})
}
