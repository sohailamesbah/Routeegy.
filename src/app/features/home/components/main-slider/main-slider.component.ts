import { Component, inject, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { getAwlOptions } from '../../../../core/utilities/owl-option-services';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-main-slider',
  imports: [CarouselModule],
  templateUrl: './main-slider.component.html',
  styleUrl: './main-slider.component.css',
})
export class MainSliderComponent implements OnInit {

  private readonly translateService = inject(TranslateService)

customOptions: OwlOptions = getAwlOptions({items:1})
    
ngOnInit(): void {
  
}




}
