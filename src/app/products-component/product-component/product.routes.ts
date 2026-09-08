import { Routes } from '@angular/router';

export const PRODUCT_ROUTES: Routes = [

  {
    path: '',

    loadComponent: () =>
      import('./product-component')
        .then(m => m.ProductComponent),

    children: [

      {
        path: 'details',

        loadComponent: () =>
          import('./details-component/details-component')
            .then(m => m.DetailsComponent)
      },


      {
        path: 'reviews',

        loadComponent: () =>
          import('./reviews-component/reviews-component')
            .then(m => m.ReviewsComponent)
      }

    ]
  }

];
