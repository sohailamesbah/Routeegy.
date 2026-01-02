import { inject } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { OwlOptions } from "ngx-owl-carousel-o";

export function getAwlOptions(options? : OwlOptions): OwlOptions{
const translateService = inject(TranslateService)




return{
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    rtl : translateService.getCurrentLang() === 'ar' ? true : false,
    autoplay:true,
    autoplaySpeed : 1450,
    autoplayTimeout: 1500,
    slideTransition :"linear",
    navText: ['', ''],
    responsive: options?.responsive  ?options.responsive :{} ,
    items: options?.items  ?options.items : 0 ,
    nav: true
  }
}


