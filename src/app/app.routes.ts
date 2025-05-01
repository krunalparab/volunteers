import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ViewVolunteersComponent } from './features/volunteers/view-volunteers/view-volunteers.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'volunteers',
    children: [
      {
        path: '',
        component: ViewVolunteersComponent
      },
      {
        path: ':id',
        loadComponent: () => import('./features/volunteers/volunteer-details/volunteer-details.component')
          .then(m => m.VolunteerDetailsComponent)
      },
      {
        path: 'edit/:id',
        loadComponent: () => import('./features/volunteers/edit-volunteer/edit-volunteer.component')
          .then(m => m.EditVolunteerComponent)
      }
    ]
  },
  {
    path: 'view-volunteers',
    component: ViewVolunteersComponent
  },
  {
    path: 'add-volunteer',
    loadComponent: () => import('./features/volunteers/add-volunteer/add-volunteer.component').then(m => m.AddVolunteerComponent)
  }
];
