import { Component, input, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Product, ColorVariant } from '../../models/product';
import { FavoritesService } from '../../services/favorites.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-producto',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.scss',
})
export class ProductoComponent implements OnInit {
  private favoritesService = inject(FavoritesService);
  private router = inject(Router);
  private scrollService = inject(ScrollService);

  product = input.required<Product>();

  colorSeleccionado = signal<ColorVariant>({ nombre: '', hex: '', imagen: '' });

  ngOnInit() {
    const p = this.product();
    const match =
      p.colores.find(c => c.imagen === p.imagen && !c.agotado) ??
      p.colores.find(c => !c.agotado) ??
      p.colores[0];
    this.colorSeleccionado.set(match);
  }

  todosAgotados(): boolean {
    const p = this.product();
    return p.colores.length > 0 && p.colores.every(c => c.agotado);
  }

  imagenParaMostrar(): string {
    return this.colorSeleccionado().imagen || this.product().imagen;
  }

  esFavorito(): boolean {
    return this.favoritesService.isFavorite(this.product().id);
  }

  toggleFavorito(): void {
    this.favoritesService.toggle(this.product());
  }

  guardarScroll(): void {
    if (this.router.url === '/') {
      this.scrollService.catalogoScroll = window.scrollY;
      this.scrollService.restaurarCatalogo = true;
    }
  }
}
