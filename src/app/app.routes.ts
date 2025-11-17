import type { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Contacto } from './contacto/contacto';
import { Productos } from './productos/productos';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'contacto', component: Contacto },
  { path: 'productos', component: Productos },
];
