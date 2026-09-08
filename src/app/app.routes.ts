import {Routes } from '@angular/router';

export const routes: Routes  = [

  // Default
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  //Home
  { path:'home', loadComponent: () => import('./home-component/home-component')
    .then(m => m.HomeComponent)
    },

    //Products
    { path:'products', loadChildren: () => import('./products-component/products.routes')
      .then(m => m.PRODUCTS_ROUTES) ,
      },


];
