import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, HostListener, inject, OnInit, PLATFORM_ID, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appImagePlaceholder]'
})
export class ImagePlaceholderDirective implements OnInit {

private readonly elememt = inject(ElementRef)
private readonly renderer2 = inject(Renderer2)
private readonly platform = inject(PLATFORM_ID)

currentElememt = this.elememt.nativeElement as HTMLImageElement



ngOnInit(): void {
  if(isPlatformBrowser(this.platform)){
    const elememt = document.createElement('span');
  elememt.classList.add('absolute', 'inset-0', 'bg-gray-500')
  this.currentElememt.after(elememt)
  this.renderer2.addClass(this.currentElememt.parentElement, 'relative')
  }
}









@HostListener('load')
onImageLoad(){
  this.currentElememt.nextElementSibling?.remove();
}



}
