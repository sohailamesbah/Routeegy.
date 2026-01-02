import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { platform } from 'os';
import { STORED_KEYS } from '../constants/StoredKeys';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

if(!req.urlWithParams.includes('cart') && !req.urlWithParams.includes('orders')) return next (req);   {

}


  const platformId = inject(PLATFORM_ID)

if(isPlatformBrowser(platformId)){
  const token = localStorage.getItem(STORED_KEYS.USER_TOKEN)


if(token){
  req = req.clone({
    setHeaders : {
     token : token
    }
  })
}




}




  return next(req);
};
