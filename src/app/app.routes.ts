import {  Routes } from '@angular/router';
import { LoginComponent } from './domains/login/page/login.component';
import { AuthGuard } from './guards/auth.guard';
import { NotFoundComponent } from './domains/not-found/not-found.component';
import { RedirectGuard } from './guards/redirect.guard';
import { RegistroEstudianteComponent } from './domains/registro-estudiante/registro-estudiante.component';

export const routes: Routes = [
    {
        path: '',
        canActivate: [AuthGuard],
        loadChildren: () => import('./domains/layout/app-routing.module').then(m => m.AppRoutingModule)
    },
    {
        path:'login',
        canActivate: [RedirectGuard],
        component:LoginComponent
    },
    {
        path:'registroEstudiante',
        component:RegistroEstudianteComponent
    },
    {
        path:'404',
        component: NotFoundComponent
    },
    {
        path: '**',
        redirectTo: '404', pathMatch: 'full'
    }
];
