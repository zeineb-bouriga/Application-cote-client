import { Routes } from '@angular/router';


export const routes: Routes = [
    {path:'conferences', loadComponent:()=> import('../conferences/conference-list/conference-list').then((m)=>m.ConferenceList)}
    
];
