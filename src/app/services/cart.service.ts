import { Injectable, signal, computed } from '@angular/core';
import { Product, ColorVariant } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);
  readonly cartItems = this.items.asReadonly();

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.cantidad, 0)
  );

  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.precio * item.cantidad, 0)
  );

  add(product: Product, color: ColorVariant, cantidad = 1): void {
    const current = this.items();
    const key = this.key(product.id, color.nombre);
    const existing = current.find(item => this.key(item.id, item.colorNombre) === key);
    if (existing) {
      this.items.set(
        current.map(item =>
          this.key(item.id, item.colorNombre) === key ? { ...item, cantidad: item.cantidad + cantidad } : item
        )
      );
    } else {
      this.items.set([...current, { ...product, imagen: color.imagen, colorNombre: color.nombre, colorHex: color.hex, cantidad }]);
    }
  }

  remove(id: number, colorNombre: string): void {
    this.items.set(this.items().filter(item => this.key(item.id, item.colorNombre) !== this.key(id, colorNombre)));
  }

  updateQuantity(id: number, colorNombre: string, cantidad: number): void {
    if (cantidad <= 0) {
      this.remove(id, colorNombre);
      return;
    }
    this.items.set(
      this.items().map(item => (this.key(item.id, item.colorNombre) === this.key(id, colorNombre) ? { ...item, cantidad } : item))
    );
  }

  clear(): void {
    this.items.set([]);
  }

  has(id: number, colorNombre?: string): boolean {
    return this.items().some(item => item.id === id && (!colorNombre || item.colorNombre === colorNombre));
  }

  private key(id: number, colorNombre: string): string {
    return `${id}__${colorNombre}`;
  }
}
