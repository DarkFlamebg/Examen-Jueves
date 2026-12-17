import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Login } from './features/login/login';
import { Productos } from './features/productos/productos';
import { Clientes } from './features/clientes/clientes';
import { Vendedores } from './features/vendedores/vendedores';
import { Configuracion } from './features/configuracion/configuracion';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'productos', pathMatch: 'full' },
      { path: 'productos', component: Productos },
      { path: 'clientes', component: Clientes },
      { path: 'vendedores', component: Vendedores },
      { path: 'configuracion', component: Configuracion },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
