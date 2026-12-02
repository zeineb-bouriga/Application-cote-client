import { Routes } from '@angular/router';
import { ConferenceList } from './features/conferences/conference-list/conference-list';
import { Home } from './core/home/home';
import { NotFound } from './core/not-found/not-found';
import { NOT_FOUND } from '@angular/core/primitives/di';

export const routes: Routes = [
    {path:'**',component:NotFound},
    {path:'',redirectTo:'home',pathMatch:"full"},
    {path:'home',component:Home},
    {path:'conferences', loadChildren:()=> import('../app/features/conferences/conferences.routes').then((m)=>m.routes)}
    
];
