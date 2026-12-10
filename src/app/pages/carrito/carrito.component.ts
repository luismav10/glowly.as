import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-carrito',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-16px)' }),
        animate('0.3s ease-out', style({ opacity: 1, transform: 'translateX(0)' })),
      ]),
      transition(':leave', [
        animate('0.2s ease-in', style({ opacity: 0, transform: 'translateX(16px)' })),
      ]),
    ]),
  ],
})
export class CarritoComponent {
  readonly cartService = inject(CartService);

  private readonly whatsappNumber = '584246758929';

  confirmarCompra(): void {
    const items = this.cartService.cartItems();
    if (items.length === 0) {
      return;
    }

    const lineas = items.map(
      item =>
        `• ${item.nombre} (${item.colorNombre}) x${item.cantidad} — $${(item.precio * item.cantidad).toFixed(2)}`
    );

    const mensaje = [
      '¡Hola Glowly.as! Quiero confirmar mi compra:',
      '',
      ...lineas,
      '',
      `Total: $${this.cartService.total().toFixed(2)}`,
      '',
      '¿Me ayudan a coordinar el pago y la entrega?',
    ].join('\n');

    const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  increase(item: CartItem): void {
    this.cartService.updateQuantity(item.id, item.colorNombre, item.cantidad + 1);
  }

  decrease(item: CartItem): void {
    this.cartService.updateQuantity(item.id, item.colorNombre, item.cantidad - 1);
  }

  remove(item: CartItem): void {
    this.cartService.remove(item.id, item.colorNombre);
  }

  vaciar(): void {
    this.cartService.clear();
  }
}
