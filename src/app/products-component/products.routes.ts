import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [

  {
    path: '',

    loadComponent: () =>
      import('./products-component')
        .then(m => m.ProductsComponent),

    children: [

      {
        path: 'product',
        loadChildren: () =>
          import('./product-component/product.routes')
            .then(m => m.PRODUCT_ROUTES)
      }

    ]
  }

];
