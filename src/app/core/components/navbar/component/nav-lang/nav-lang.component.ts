// // nav-lang.component.ts

// import { Component, DOCUMENT, inject, Renderer2, signal } from '@angular/core';
// import { TranslateService } from '@ngx-translate/core';

// @Component({
//   selector: 'app-nav-lang', 
//   standalone: true,
//   imports: [],
//   templateUrl: './nav-lang.component.html',
// })
// export class NavLangComponent {  
//   private readonly translateService = inject(TranslateService)
//   private readonly DOCUMENT = inject(DOCUMENT)
//   private readonly renderer2 = inject(Renderer2)

//   isOpen = signal(false);
//   currentLang = this.translateService.getCurrentLang();

//   toggleDropdown() {
//     this.isOpen.update(value => !value);
//   }

//   changeLang(lang: string) : void{
//     this.translateService.use(lang)
//     this.isOpen.set(false);
//     this.currentLang= lang
//     this.renderer2.setAttribute(this.DOCUMENT.documentElement, 'lang' , lang);
//     this.renderer2.setAttribute(this.DOCUMENT.documentElement, 'dir' , lang === 'ar' ? 'rtl' : 'ltr');
//   }
// }