import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Personaje } from './service/personaje';
import { Contacto } from './contacto/contacto';

export const routes: Routes = [
     {path:'',component: Home},
    {path:'Personaje',component: Personaje},
    {path:'Contacto',component: Contacto},
   
];
