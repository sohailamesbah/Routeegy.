import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth-guard';
import { loggedGuard } from './core/guards/logged-guard';
import { WishlistPageComponent } from './features/wishlist/pages/wishlist-page/wishlist-page.component';
import { LoginFormComponent } from './features/auth/components/login-form/login-form.component';
import { LoginPageComponent } from './features/auth/pages/login-page/login-page.component';

export const routes: Routes = [

  // 🔐 Main Layout (Protected)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
{ path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadChildren: () =>
          import('./features/home/pages/home.routs')
            .then(m => m.HOME_ROUTES),
            title: 'Home'
      },

      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/product.routes')
            .then(m => m.PRODUCTS_ROUTES),
                        title: 'Products'

      },

      {
        path: 'categories',
        loadChildren: () =>
          import('./features/categories/categories.routes')
            .then(m => m.CATEGORIES_ROUTES),
                        title: 'Categories'

      },

      {
        path: 'brands',
        loadChildren: () =>
          import('./features/brands/brands.routes')
            .then(m => m.BRANDS_ROUTES),
                        title: 'Brands'

      },

      {
        path: 'cart',
        loadChildren: () =>
          import('./features/cart/cart.routes')
            .then(m => m.CART_ROUTES),
                        title: 'Cart'

      },
      {
  path: 'wishlist',
  loadChildren: () =>
    import('./features/wishlist/wishlist.routes')
      .then(m => m.WISHLIST_ROUTES),
                  title: 'Wishlist'

},




      {
        path: 'payment/:cartId',
        loadChildren: () =>
          import('./features/payment/payment.routes')
            .then(m => m.PAYMENT_ROUTES)
      },

      {
        path: 'allorders',
        loadChildren: () =>
          import('./features/orders/orders.routes')
            .then(m => m.ORDERS_ROUTES),
                        title: 'All Orders'

      },

      {
        path: 'details/:id/:slug',
        loadComponent: () =>
          import('./features/products/products-details/products-details.component')
            .then(m => m.ProductsDetailsComponent),
             title: 'Product Details'

      },

      {
        path: 'details/:id',
        loadComponent: () =>
          import('./features/products/products-details/products-details.component')
            .then(m => m.ProductsDetailsComponent),
                        title: 'Product Details'

      }
    ]
  },

  // 🔓 Auth Layout
  {
    path: '',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./core/layout/auth-layout/auth-layout.component')
        .then(m => m.AuthLayoutComponent),
    loadChildren: () =>
      import('./features/auth/auth.routes')
        .then(m => m.AUTH_ROUTES)
  },

  // ❌ Not Found
  {
    path: 'not-found',
    loadComponent: () =>
      import('./features/static-pages/not-found/not-found.component')
        .then(m => m.NotFoundComponent),
                    title: 'Page Not Found'

  },

  {
    path: '**',
    redirectTo: 'not-found'
  },






];
