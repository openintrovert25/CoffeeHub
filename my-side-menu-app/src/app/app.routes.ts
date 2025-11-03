import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard'; // adjust if your guard is in another folder

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
  path: 'login',
  loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage),
    },
{
  path: 'signup',
  loadComponent: () => import('./pages/signup/signup.page').then(m => m.SignupPage),
},


  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
    canActivate: [AuthGuard],
  },

  {
  path: 'menu',
  loadComponent: () => import('./pages/menu/menu.page').then(m => m.MenuPage),
  
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./pages/tasks/tasks.page').then((m) => m.TasksPage),
    canActivate: [AuthGuard],
  },
  {
    path: 'notes',
    loadComponent: () =>
      import('./pages/notes/notes.page').then((m) => m.NotesPage),
    canActivate: [AuthGuard],
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./pages/profile/profile.page').then((m) => m.ProfilePage),
    canActivate: [AuthGuard],
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.page').then((m) => m.AboutPage),
  },
  {
    path: 'developers',
    loadComponent: () =>
      import('./pages/developers/developers.page').then((m) => m.DevelopersPage),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart/cart.page').then((m) => m.CartPage),
    canActivate: [AuthGuard],
  },
  

  {
    path: '**',
    redirectTo: 'login',
  },
  
  
];
