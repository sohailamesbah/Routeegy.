import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page/login-page.component')
        .then(m => m.LoginPageComponent),
        title: 'Login Page'
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register-page/register-page.component')
        .then(m => m.RegisterPageComponent),
                title: 'Register Page'

  },

  {
    path: 'forget-password',
    loadComponent: () =>
      import('./pages/forget-password-page/forget-password-page.component')
        .then(m => m.ForgetPasswordPageComponent),
                        title: 'Forget Password Page'

  }

];
