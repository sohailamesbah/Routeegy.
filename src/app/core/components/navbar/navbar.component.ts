import { Component, inject, Input, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../features/auth/services/auth.service';
import { CartServices } from '../../../features/cart/services/cart-services';
import { AsyncPipe, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, AsyncPipe ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

private readonly authService = inject(AuthService)
public readonly cartServices = inject(CartServices);
public readonly platform = inject(PLATFORM_ID);

  @Input () islogin = false

  logOut(){
   this.authService.logOut();
  }



ngOnInit(): void { 
  if(this.islogin && isPlatformBrowser(this.platform))  { 
    this.cartServices.getCart(); } 

}





}
