import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'books',
    loadComponent: () => import('./components/book-list/book-list.component').then(m => m.BookListComponent)
  },
  {
    path: 'books/:id',
    loadComponent: () => import('./components/book-detail/book-detail.component').then(m => m.BookDetailComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent),
    canActivate: [authGuard]
  },
  {
    path: 'orders',
    loadComponent: () => import('./components/orders/orders.component').then(m => m.OrdersComponent),
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./components/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'books',
        loadComponent: () => import('./components/admin/admin-books/admin-books.component').then(m => m.AdminBooksComponent)
      },
      {
        path: 'books/new',
        loadComponent: () => import('./components/admin/admin-book-form/admin-book-form.component').then(m => m.AdminBookFormComponent)
      },
      {
        path: 'books/edit/:id',
        loadComponent: () => import('./components/admin/admin-book-form/admin-book-form.component').then(m => m.AdminBookFormComponent)
      },
      {
        path: 'reviews',
        loadComponent: () => import('./components/admin/admin-reviews/admin-reviews.component').then(m => m.AdminReviewsComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
