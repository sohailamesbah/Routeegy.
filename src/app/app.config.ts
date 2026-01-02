import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withEnabledBlockingInitialNavigation } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { provideAngularSvgIcon } from 'angular-svg-icon';
import {provideTranslateService, provideTranslateLoader} from "@ngx-translate/core";
import {provideTranslateHttpLoader} from "@ngx-translate/http-loader";

import { withFetch } from '@angular/common/http';
import { withRouterConfig } from '@angular/router';


import { routes } from './app.routes';
import { provideClientHydration, withEventReplay, withIncrementalHydration } from '@angular/platform-browser';
import { provideToastr } from 'ngx-toastr';
import { loadingSpinnerInterceptor } from './core/interceptors/loading-spinner-interceptor';
import { tokenInterceptor } from './core/interceptors/token-interceptor';
import { errorsInterceptor } from './core/interceptors/errors-interceptor';
import { cacheInterceptor } from './core/interceptors/cache-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    
    provideRouter(routes ),
     provideClientHydration(withEventReplay() , withIncrementalHydration()),




provideHttpClient(withFetch() , withInterceptors( [tokenInterceptor , errorsInterceptor , cacheInterceptor ,loadingSpinnerInterceptor])),

provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: '/i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'ar',
      lang: 'en'
    }),





provideAnimations(),
    provideAngularSvgIcon(),
        provideToastr({
          preventDuplicates:true,
        }),
        
        
        



  ]
};
