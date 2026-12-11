import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { FavoritesService } from '../../services/favorites.service';
import { ProductoComponent } from '../../components/producto/producto.component';

@Component({
  selector: 'app-favoritos',
  imports: [ProductoComponent, RouterLink],
  templateUrl: './favoritos.component.html',
  styleUrl: './favoritos.component.scss',
  animations: [
    trigger('flyIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.3s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class FavoritosComponent {
  readonly favoritesService = inject(FavoritesService);

  constructor() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }
}
