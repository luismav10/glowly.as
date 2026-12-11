import { Component, computed, effect, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FacturaService } from '../../services/factura.service';
import { CartService } from '../../services/cart.service';
import { FavoritesService } from '../../services/favorites.service';
import { ColorVariant, Product } from '../../models/product';

@Component({
  selector: 'app-producto-detalle',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.scss',
})
export class ProductoDetalleComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private facturaService = inject(FacturaService);
  readonly cartService = inject(CartService);
  readonly favoritesService = inject(FavoritesService);

  private id = toSignal(this.route.paramMap.pipe(map(p => Number(p.get('id')))), { initialValue: 0 });
  private products = toSignal(this.facturaService.productos$, { initialValue: [] as Product[] });

  readonly product = computed(() => this.products().find(p => p.id === this.id()) ?? null);
  readonly selectedColor = signal<ColorVariant | null>(null);
  private lastProductId: number | null = null;

  constructor() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    effect(() => {
      const p = this.product();
      if (!p) {
        this.selectedColor.set(null);
        this.lastProductId = null;
        return;
      }
      if (this.lastProductId !== p.id) {
        this.lastProductId = p.id;
        const match =
          p.colores.find(c => c.imagen === p.imagen && !c.agotado) ??
          p.colores.find(c => !c.agotado) ??
          p.colores[0] ??
          null;
        this.selectedColor.set(match);
      }
    });
  }

  agotadoSeleccionado(): boolean {
    return !!this.selectedColor()?.agotado;
  }

  todosAgotados(): boolean {
    const p = this.product();
    return !!p && p.colores.length > 0 && p.colores.every(c => c.agotado);
  }

  image(): string {
    const p = this.product();
    const c = this.selectedColor();
    return c?.imagen || p?.imagen || '';
  }

  selectColor(c: ColorVariant) {
    this.selectedColor.set(c);
  }

  addToCart() {
    const p = this.product();
    const c = this.selectedColor();
    if (!p || !c || c.agotado) return;
    this.cartService.add(p, c);
  }

  toggleFav() {
    const p = this.product();
    const c = this.selectedColor();
    if (!p || !c) return;
    this.favoritesService.toggle({ ...p, imagen: c.imagen });
  }

  volver() {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/']);
    }
  }
}
