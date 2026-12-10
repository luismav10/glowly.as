import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { FavoritosComponent } from './pages/favoritos/favoritos.component';
import { CarritoComponent } from './pages/carrito/carrito.component';
import { ProductoDetalleComponent } from './pages/producto-detalle/producto-detalle.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'producto/:id', component: ProductoDetalleComponent },
  { path: 'favoritos', component: FavoritosComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: '**', redirectTo: '' },
];
