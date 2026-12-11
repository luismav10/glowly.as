import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-carrito',
  imports: [DecimalPipe, FormsModule, RouterLink],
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

  constructor() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }

  private readonly whatsappNumbers = [
    { etiqueta: 'Opción 1', numero: '584246758929', mostrar: '+58 424-675-8929' },
    { etiqueta: 'Opción 2', numero: '584120760006', mostrar: '+58 412-076-0006' },
  ];

  numeroSeleccionado = this.whatsappNumbers[0].numero;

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
      '¿Me confirman la disponibilidad de tallas para poder procesar mi orden?',
    ].join('\n');

    const url = `https://wa.me/${this.numeroSeleccionado}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  get whatsappOpciones() {
    return this.whatsappNumbers;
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
