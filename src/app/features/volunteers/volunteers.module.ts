import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ViewVolunteersComponent } from './view-volunteers/view-volunteers.component';

const routes: Routes = [
  { path: '', component: ViewVolunteersComponent },
  { path: 'add', loadComponent: () => import('./add-volunteer/add-volunteer.component').then(m => m.AddVolunteerComponent) }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ]
})
export class VolunteersModule { } 