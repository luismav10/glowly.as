
import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private items = signal<Product[]>([]);
  readonly favorites = this.items.asReadonly();

  toggle(product: Product): void {
    const current = this.items();
    const exists = current.some(item => item.id === product.id);
    if (exists) {
      this.items.set(current.filter(item => item.id !== product.id));
    } else {
      this.items.set([...current, product]);
    }
  }

  isFavorite(id: number): boolean {
    return this.items().some(item => item.id === id);
  }

  remove(id: number): void {
    this.items.set(this.items().filter(item => item.id !== id));
  }
}
