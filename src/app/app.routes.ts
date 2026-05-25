import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home').then(m => m.Home)
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./portfolio').then(m => m.Portfolio)
  },
  {
    path: 'about',
    loadComponent: () => import('./about').then(m => m.About)
  },
  {
    path: 'blog/:slug',
    loadComponent: () => import('./blog-detail').then(m => m.BlogDetail)
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact').then(m => m.Contact)
  },
  {
    path: 'admin',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./admin/login').then(m => m.AdminLogin)
      },
      {
        path: '',
        loadComponent: () => import('./admin/layout').then(m => m.AdminLayout),
        canActivate: [() => import('./services/admin.guard').then(m => m.adminGuard)],
        children: [
          {
             path: '',
             redirectTo: 'dashboard',
             pathMatch: 'full'
          },
          {
            path: 'dashboard',
            loadComponent: () => import('./admin/dashboard').then(m => m.AdminDashboard)
          },
          {
            path: 'posts',
            loadComponent: () => import('./admin/posts').then(m => m.AdminPosts)
          },
          {
            path: 'projects',
            loadComponent: () => import('./admin/projects').then(m => m.AdminProjects)
          },
          {
            path: 'inquiries',
            loadComponent: () => import('./admin/inquiries').then(m => m.AdminInquiries)
          }
        ]
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
