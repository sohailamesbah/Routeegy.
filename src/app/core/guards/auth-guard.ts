import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { STORED_KEYS } from '../constants/StoredKeys';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../features/auth/services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

const router = inject(Router);
const platform = inject(PLATFORM_ID);
const authService = inject(AuthService);





if (isPlatformBrowser(platform)) {
  const token = localStorage.getItem(STORED_KEYS.USER_TOKEN);

if(token && authService.decodeToken(token)){
  return true;

} else{
  return router.parseUrl('/login');

}



} else{
  return true
}


  

};
