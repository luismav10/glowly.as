import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';
import { Invoice } from '../models/invoice';

@Injectable({ providedIn: 'root' })
export class FacturaService {
  private productos: Product[] = [
    {
      id: 39, nombre: 'Set Tela Fría Musera Sport', precio: 24, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-tela-fria-musera-sport-negro-blanco.jpeg',
      colores: [
        { nombre: 'Negro/Blanco', hex: '#2f2f2f', imagen: 'assets/images/sets/set-tela-fria-musera-sport-negro-blanco.jpeg' },
        { nombre: 'Azul Marino/Celeste', hex: '#1a237e', imagen: 'assets/images/sets/set-tela-fria-musera-sport-azul-marino-celeste.jpeg', agotado:true  },
        { nombre: 'Vinotinto/Rosado', hex: '#880e4f', imagen: 'assets/images/sets/set-tela-fria-musera-sport-vinotinto-rosado.jpeg', agotado:true   },
        { nombre: 'Marrón/Crema', hex: '#6d4c41', imagen: 'assets/images/sets/set-tela-fria-musera-sport-marron-crema.jpeg' },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/sets/set-tela-fria-musera-sport-amarillo.jpeg' },
      ],
    },
    {
      id: 3, nombre: 'Set Musera Sport', precio: 21, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-muser-sport-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/sets/set-muser-sport-negro.jpeg' },
        { nombre: 'Vinotinto', hex: '#880e4f', imagen: 'assets/images/sets/set-musera-sport-vinotinto.jpeg', agotado:true  },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/sets/set-musera-sport-rosado.jpeg', agotado:true  },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/sets/set-musera-sport-marron.jpeg' },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/sets/set-musera-sport-morado.jpeg', agotado:true  },
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/sets/set-musera-sport-azul-marino.jpeg', agotado:true  },
        { nombre: 'Rojo', hex: '#bd1111', imagen: 'assets/images/sets/set-musera-sport-rojo.jpeg', agotado: true },
        { nombre: 'Crema', hex: '#efe2c6', imagen: 'assets/images/sets/set-musera-sport-crema.jpeg', agotado: true },
      ],
    },
    {
      id: 17, nombre: 'Enterizo Bota Ancha', precio: 26, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-bota-ancha-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/enterizos/enterizo-bota-ancha-negro.jpeg', agotado:true  },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/enterizos/enterizo-bota-ancha-rosado.jpeg' },
      ],
    },
    {
      id: 14, nombre: 'Enterizo Musera Sport', precio: 23, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-musera-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/enterizos/enterizo-musera-negro.jpeg' },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/enterizos/enterizo-musera-morado.jpeg' },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/enterizos/enterizo-musera-rojo.jpeg' },
      ],
    },
    {
      id: 35, nombre: 'Set Musera Sport Corto', precio: 21, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-musera-sport-negro-corto.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/sets/set-musera-sport-negro-corto.jpeg', agotado:true  },
      ],
    },
    {
      id: 16, nombre: 'Enterizo Básico', precio: 20, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-basico-azul.jpeg',
      colores: [
        { nombre: 'Azul', hex: '#0a3055', imagen: 'assets/images/enterizos/enterizo-basico-azul.jpeg' },
        { nombre: 'Vino', hex: '#880e4f', imagen: 'assets/images/enterizos/enterizo-basico-vino.jpeg' },
      ],
    },
    {
      id: 40, nombre: 'Enterizo Tela Premium', precio: 26, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-tela-fria-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/enterizos/enterizo-tela-fria-negro.jpeg' },
        { nombre: 'Azul Eléctrico', hex: '#0B5ED7', imagen: 'assets/images/enterizos/enterizo-tela-fria-azul-electrico.jpeg' },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/enterizos/enterizo-tela-fria-morado.jpeg' },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/enterizos/enterizo-tela-fria-rojo.jpeg' },
        { nombre: 'Fucsia', hex: '#d02b83', imagen: 'assets/images/enterizos/enterizo-tela-fria-vinotinto.jpeg' },
      ],
    },
    {
      id: 44, nombre: 'Set Tela Fría Manga Corta', precio: 22, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-tela-fria-manga-corta-negro.jpg',
      colores: [
        { nombre: 'Negro', hex: '#000000', imagen: 'assets/images/sets/set-tela-fria-manga-corta-negro.jpg' },
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/sets/set-tela-fria-manga-corta-azul-marino.jpeg' },
        { nombre: 'Vinotinto', hex: '#880e4f', imagen: 'assets/images/sets/set-tela-fria-manga-corta-vinotinto.jpeg' },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/sets/set-tela-fria-manga-corta-marron.jpeg',agotado:true },
        { nombre: 'Morado Oscuro', hex: '#4a148c', imagen: 'assets/images/sets/set-tela-fria-manga-corta-morado-oscuro.jpeg', agotado: true },
      ],
    },
    {
      id: 52, nombre: 'Set Tela Fría Manga Larga', precio: 25, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-tela-fria-manga-larga-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#000000', imagen: 'assets/images/sets/set-tela-fria-manga-larga-negro.jpeg' },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/sets/set-tela-fria-manga-larga-marron.jpeg' },
        { nombre: 'Vinotinto', hex: '#880e4f', imagen: 'assets/images/sets/set-tela-fria-manga-larga-vinotinto.jpeg' },
      ],
    },
    {
      id: 51, nombre: 'Set Tela Fría Corte Cuadrado', precio: 21, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-tela-fria-corte-cuadrado-rosado.jpeg',
      colores: [
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/sets/set-tela-fria-corte-cuadrado-rosado.jpeg' },
      ],
    },
    {
      id: 45, nombre: 'Set Tela Fría con Bolsillo', precio: 22, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-tela-fria-bolsillo-rosado.jpeg',
      colores: [
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/sets/set-tela-fria-bolsillo-rosado.jpeg', agotado:true  },
        { nombre: 'Celeste', hex: '#87ceeb', imagen: 'assets/images/sets/set-tela-fria-bolsillo-celeste.jpeg', agotado:true  },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/sets/set-tela-fria-bolsillo-amarillo.jpeg' },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/sets/set-tela-fria-bolsillo-rojo.jpeg',agotado:true  },
      ],
    },
    {
      id: 46, nombre: 'Set de Falda', precio: 23, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-falda-amarillo.jpeg',
      colores: [
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/sets/set-falda-amarillo.jpeg' },
      ],
    },


    {
      id: 38, nombre: 'Buzo Musera Sport', precio: 13, categoria: 'Buzos', icono: '🧥',
      imagen: 'assets/images/buzos/buzo-musera-sport-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/buzos/buzo-musera-sport-negro.jpeg', agotado: true },
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/buzos/buzo-musera-sport-azul-marino.jpeg' },
        { nombre: 'Celeste', hex: '#87ceeb', imagen: 'assets/images/buzos/buzo-musera-sport-celeste.jpeg', agotado: true },
        { nombre: 'Crema', hex: '#efe2c6', imagen: 'assets/images/buzos/buzo-musera-sport-crema.jpeg' ,agotado:true},
        { nombre: 'Vinotinto', hex: '#880e4f', imagen: 'assets/images/buzos/buzo-musera-sport-vinotinto.jpeg', agotado:true },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/buzos/buzo-musera-sport-marron.jpeg' },
        { nombre: 'Lila', hex: '#dfabeb', imagen: 'assets/images/buzos/buzo-musera-sport-rosa-palido.jpeg' },
        { nombre: 'Rosa Pastel', hex: '#f7b6c8', imagen: 'assets/images/buzos/buzo-musera-sport-rosa-pastel.jpeg' },
      ],
    },
    {
      id: 47, nombre: 'Cardigan Deportivo', precio: 13, categoria: 'Cardigans', icono: '🧥',
      imagen: 'assets/images/cardigans/cardigan-deportivo-beige.jpeg',
      colores: [
        { nombre: 'Beige', hex: '#d8c3a5', imagen: 'assets/images/cardigans/cardigan-deportivo-beige.jpeg' },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/cardigans/cardigan-deportivo-amarillo.jpeg' },
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/cardigans/cardigan-deportivo-blanco.jpeg' },
        { nombre: 'Rosado', hex: '#ffcefc', imagen: 'assets/images/cardigans/cardigan-deportivo-rosado.jpeg' },
      ],
    },
    {
      id: 33, nombre: 'Top Premium', precio: 10, categoria: 'Tops', icono: '👚',
      imagen: 'assets/images/tops/top-deportivo-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#1a1a1a', imagen: 'assets/images/tops/top-deportivo-negro.jpeg' },
        { nombre: 'Azul Eléctrico', hex: '#0B5ED7', imagen: 'assets/images/tops/top-deportivo-azul-electrico.jpeg' },
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/tops/top-deportivo-blanco.jpeg' },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/tops/top-deportivo-amarillo.jpeg',agotado:true  },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/tops/top-deportivo-marron.jpeg' },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/tops/top-deportivo-rojo.jpeg' },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/tops/top-deportivo-rosado.jpeg',agotado:true  },
        { nombre: 'Lila', hex: '#ce93d8', imagen: 'assets/images/tops/top-deportivo-lila.jpeg',agotado:true  },
        { nombre: 'Celeste', hex: '#87ceeb', imagen: 'assets/images/tops/top-deportivo-celeste.jpeg' },
      ],
    },
    {
      id: 49, nombre: 'Top Premium Animal Print', precio: 10, categoria: 'Tops', icono: '👚',
      imagen: 'assets/images/tops/top-premium-animal-print-marron.jpeg',
      colores: [
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/tops/top-premium-animal-print-marron.jpeg' },
        { nombre: 'Gris Oscuro', hex: '#424242', imagen: 'assets/images/tops/top-premium-animal-print-gris-oscuro.jpeg' },
        { nombre: 'Gris Claro', hex: '#bdbdbd', imagen: 'assets/images/tops/top-premium-animal-print-gris-claro.jpeg' },
      ],
    },
    {
      id: 41, nombre: 'Set DFYNE', precio: 21, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-dupe-dfyne-rosado.jpeg',
      colores: [
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/sets/set-dupe-dfyne-rosado.jpeg',agotado:true  },
        { nombre: 'Celeste', hex: '#7ba9ee', imagen: 'assets/images/sets/set-dupe-dfyne-celeste.jpeg' },
        { nombre: 'Azul Eléctrico', hex: '#0B5ED7', imagen: 'assets/images/sets/set-dupe-dfyne-azul-electrico.jpeg' },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/sets/set-dupe-dfyne-morado.jpeg', agotado: true },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/sets/set-dupe-dfyne-rojo.jpeg' },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/sets/set-dupe-dfyne-gris.jpeg',agotado:true  },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/sets/set-dupe-dfyne-amarillo.jpeg' },
      ],
    },
    {
      id: 42, nombre: 'Set DFYNE Corte Redondo', precio: 25, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-dupe-dfyne-redondo-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/sets/set-dupe-dfyne-redondo-negro.jpeg' },
        { nombre: 'Azul Eléctrico', hex: '#0B5ED7', imagen: 'assets/images/sets/set-dupe-dfyne-redondo-azul-electrico.jpeg', agotado: true },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/sets/set-dupe-dfyne-redondo-morado.jpeg' },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/sets/set-dupe-dfyne-redondo-rojo.jpeg' },
        { nombre: 'Celeste', hex: '#87ceeb', imagen: 'assets/images/sets/set-dupe-dfyne-celeste-redondo.jpeg', agotado: true },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/sets/set-dupe-dfyne-amarillo-redondo.jpeg', agotado: true },
      ],
    },
    {
      id: 48, nombre: 'Set Premium Blusa de Tiros', precio: 23, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-premium-blusa-tiros-azul-electrico.jpeg',
      colores: [
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/sets/set-premium-blusa-tiros-azul-marino.jpeg', agotado: true },
        { nombre: 'Azul Eléctrico', hex: '#0B5ED7', imagen: 'assets/images/sets/set-premium-blusa-tiros-azul-electrico.jpeg', agotado: true },
        { nombre: 'Negro', hex: '#1a1a1a', imagen: 'assets/images/sets/set-premium-blusa-tiros-negro.jpeg', agotado: true },
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/sets/set-premium-blusa-tiros-rojo.jpeg', agotado: true },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/sets/set-premium-blusa-tiros-morado.jpeg', agotado: true },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/sets/set-premium-blusa-tiros-rosado.jpeg', agotado: true },
        { nombre: 'Fucsia', hex: '#d02b83', imagen: 'assets/images/sets/set-premium-blusa-tiros-vinotinto.jpeg', agotado: true },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/sets/set-premium-blusa-tiros-gris.jpeg', agotado: true },
      ],
    },
    {
      id: 43, nombre: 'Set de Leggins', precio: 29, categoria: 'Sets', icono: '👕',
      imagen: 'assets/images/sets/set-leggins-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/sets/set-leggins-negro.jpeg' },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/sets/set-leggins-rosado.jpeg' },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/sets/set-leggins-morado.jpeg' },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/sets/set-leggins-amarillo.jpeg' },
        { nombre: 'Azul Eléctrico', hex: '#0B5ED7', imagen: 'assets/images/sets/set-leggins-azul-electrico.jpeg', agotado: true },
      ],
    },
    {
      id: 37, nombre: 'Blusa de Tiros', precio: 12, categoria: 'Blusas', icono: '👚',
      imagen: 'assets/images/blusas/blusa-tiros-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/blusas/blusa-tiros-negro.jpeg' },
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/blusas/blusa-tiros-blanco.jpeg',agotado:true  },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/blusas/blusa-tiros-gris.jpeg',agotado:true  },
        { nombre: 'Celeste', hex: '#87ceeb', imagen: 'assets/images/blusas/blusa-tiros-celeste.jpeg',agotado:true  },
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/blusas/blusa-tiros-azul-marino.jpeg', agotado: true },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/blusas/blusa-tiros-amarilo.jpeg',agotado:true  },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/blusas/blusa-tiros-morado.jpeg',agotado:true  },
        { nombre: 'Rojo', hex: '#bd1111', imagen: 'assets/images/blusas/blusa-tiros-rojo.jpeg',agotado:true  },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/blusas/blusa-tiros-rosado.jpeg' },
      ],
    },
    {
      id: 36, nombre: 'Blusa Corte Redondo', precio: 13, categoria: 'Blusas', icono: '👚',
      imagen: 'assets/images/blusas/blusa-cuadrado-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/blusas/blusa-cuadrado-negro.jpeg', agotado: true },
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/blusas/blusa-cuadrado-blanco.jpeg', agotado: true },
        { nombre: 'Azul', hex: '#0B5ED7', imagen: 'assets/images/blusas/blusa-cuadrado-azul.jpeg', agotado: true },
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/blusas/blusa-cuadrado-azul-marino.jpeg', agotado: true },
        { nombre: 'Amarillo', hex: '#ffee54', imagen: 'assets/images/blusas/blusa-cuadrado-amarillo.jpeg', agotado: true },
        { nombre: 'Morado', hex: '#7b1fa2', imagen: 'assets/images/blusas/blusa-cuadrado-morado.jpeg', agotado: true },
        { nombre: 'Rojo', hex: '#bd1111', imagen: 'assets/images/blusas/blusa-cuadrado-rojo.jpeg', agotado: true },
      ],
    },
    {
      id: 57, nombre: 'Enterizo Cruzado', precio: 21, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-cruzado-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#1a1a1a', imagen: 'assets/images/enterizos/enterizo-cruzado-negro.jpeg' },
      ],
    },
    {
      id: 5, nombre: 'Short Premium', precio: 12, categoria: 'Shorts', icono: '🩳',
      imagen: 'assets/images/shorts/short-premium-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#1a1a1a', imagen: 'assets/images/shorts/short-premium-negro.jpeg' },
        { nombre: 'Rojo', hex: '#8b0a1a', imagen: 'assets/images/shorts/short-premium-rojo.jpeg' },
        { nombre: 'Morado', hex: '#4a1849', imagen: 'assets/images/shorts/short-premium-morado.jpeg' },
        { nombre: 'Celeste', hex: '#7bb0d8', imagen: 'assets/images/shorts/short-premium-celeste.jpeg' },
        { nombre: 'Morado Oscuro', hex: '#3a1c3a', imagen: 'assets/images/shorts/short-premium-morado-oscuro.jpeg' },
        { nombre: 'Lila', hex: '#c8a2d8', imagen: 'assets/images/shorts/short-premium-lila.jpeg' },
        { nombre: 'Crema', hex: '#e6d3ba', imagen: 'assets/images/shorts/short-premium-crema.jpeg' },
        { nombre: 'Azul Marino', hex: '#183048', imagen: 'assets/images/shorts/short-premium-azul-marino.jpeg' },
        { nombre: 'Rosado', hex: '#d8a8c0', imagen: 'assets/images/shorts/short-premium-rosado.jpeg', agotado: true },
        { nombre: 'Gris', hex: '#9a9a9a', imagen: 'assets/images/shorts/short-premium-gris.jpeg' },
        { nombre: 'Verde Oliva', hex: '#7a7f5a', imagen: 'assets/images/shorts/short-premium-verde-oliva.jpeg' },
        { nombre: 'Verde Menta', hex: '#7ec8a8', imagen: 'assets/images/shorts/short-premium-verde-menta.jpeg' },
        { nombre: 'Blanco', hex: '#f0f0ee', imagen: 'assets/images/shorts/short-premium-blanco.jpeg' },
      ],
    },
    {
      id: 53, nombre: 'Short Premium Corte V', precio: 12, categoria: 'Shorts', icono: '🩳',
      imagen: 'assets/images/shorts/short-premium-corte-v-marron.jpeg',
      colores: [
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/shorts/short-premium-corte-v-marron.jpeg' },
        { nombre: 'Morado', hex: '#714b7a', imagen: 'assets/images/shorts/short-premium-corte-v-morado.jpeg' },
      ],
    },



    {
      id: 1, nombre: 'Franela de Compresión', precio: 10, categoria: 'Franelas de Compresión', icono: '🧥',
      imagen: 'assets/images/franelas-compresion/buzo-blanco.jpeg',
      colores: [
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/franelas-compresion/buzo-blanco.jpeg' },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/franelas-compresion/buzo-gris.jpeg' },
        { nombre: 'Gris Claro', hex: '#bdbdbd', imagen: 'assets/images/franelas-compresion/buzo-gris-claro.jpeg' },
        { nombre: 'Vinotinto', hex: '#880e4f', imagen: 'assets/images/franelas-compresion/buzo-vinotinto.jpeg', agotado: true },
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/franelas-compresion/buzo-negro.jpeg' },
        { nombre: 'Azul Marino', hex: '#1a237e', imagen: 'assets/images/franelas-compresion/buzo-azul-marino.jpeg' },
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/franelas-compresion/buzo-rosado.jpeg' },
        { nombre: 'Verde', hex: '#7a9b7a', imagen: 'assets/images/franelas-compresion/buzo-verde.jpeg' },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/franelas-compresion/buzo-marron.jpeg' },
      ],
    },
    {
      id: 56, nombre: 'Buzo Tipo Compresión', precio: 13, categoria: 'Franelas de Compresión', icono: '🧥',
      imagen: 'assets/images/franelas-compresion/buzo-tipo-compresion-blanco.jpeg',
      colores: [
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/franelas-compresion/buzo-tipo-compresion-blanco.jpeg', agotado: true },
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/franelas-compresion/buzo-tipo-compresion-negro.jpeg', agotado: true },
      ],
    },
    {
      id: 7, nombre: 'Pants Deportivos', precio: 18, categoria: 'Pants', icono: '🩱',
      imagen: 'assets/images/leggins/leggins-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/leggins/leggins-negro.jpeg' },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/leggins/leggins-gris.jpeg' },
        { nombre: 'Azul', hex: '#083766', imagen: 'assets/images/leggins/leggins-azul.jpeg' },
        { nombre: 'Vino', hex: '#880e4f', imagen: 'assets/images/leggins/leggins-vino.jpeg' },
        { nombre: 'Rosado', hex: '#ffabd8', imagen: 'assets/images/leggins/leggins-rosado.jpeg', agotado: true },
      ],
    },

    {
      id: 12, nombre: 'Leggins', precio: 13, categoria: 'Leggins', icono: '🩱',
      imagen: 'assets/images/leggins/leggins-marron.jpeg',
      colores: [
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/leggins/leggins-marron.jpeg' },
      ],
    },
    {
      id: 11, nombre: 'Enterizo Bota Campana', precio: 13, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-bota-campana-negro.jpeg',
      colores: [
        { nombre: 'Azul', hex: '#093d70', imagen: 'assets/images/enterizos/enterizo-bota-campana-azul-marino.jpeg' },
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/enterizos/enterizo-bota-campana-negro.jpeg' },
      ],
    },
    {
      id: 15, nombre: 'Falda Short Running', precio: 13, categoria: 'Shorts', icono: '🩳',
      imagen: 'assets/images/shorts/short-running-negro.jpeg',
      colores: [
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/shorts/short-running-blanco.jpeg' },
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/shorts/short-running-negro.jpeg',agotado:true  },
        { nombre: 'Celeste', hex: '#87ceeb', imagen: 'assets/images/shorts/short-running-celeste.jpeg',agotado:true  },
        { nombre: 'Rosado', hex: '#fcb4cc', imagen: 'assets/images/shorts/short-running-rosado.jpeg' },
        { nombre: 'Amarillo', hex: '#fefe80', imagen: 'assets/images/shorts/short-running-amarillo.jpeg', agotado:true },
      ],
    },
    {
      id: 20, nombre: 'Medias Básicas', precio: 2, categoria: 'Medias', icono: '🧦',
      imagen: 'assets/images/medias/medias-basicas.jpeg',
      colores: [
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/medias/medias-basicas.jpeg' },
      ],
    },

    {
      id: 32, nombre: 'Vestido Deportivo', precio: 21, categoria: 'Vestidos', icono: '👗',
      imagen: 'assets/images/vestidos/vestido-deportivo-vino.jpeg',
      colores: [
        { nombre: 'Vino', hex: '#880e4f', imagen: 'assets/images/vestidos/vestido-deportivo-vino.jpeg',agotado:true  },
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/vestidos/vestido-deportivo-negro.jpeg' },
        { nombre: 'Azul', hex: '#0a3055', imagen: 'assets/images/vestidos/vestido-deportivo-azul.jpeg',agotado:true  },
      ],
    },
    {
      id: 24, nombre: 'Enterizo Gym', precio: 16, categoria: 'Enterizos', icono: '👗',
      imagen: 'assets/images/enterizos/enterizo-gym-azul.jpg',
      colores: [
        { nombre: 'Azul', hex: '#0a3055', imagen: 'assets/images/enterizos/enterizo-gym-azul.jpg' },
      ],
    },
    {
      id: 25, nombre: 'Leggins Premium', precio: 19, categoria: 'Leggins', icono: '🩱',
      imagen: 'assets/images/leggins/leggins-premium-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/leggins/leggins-premium-negro.jpeg' },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/leggins/leggins-premium-gris.jpeg' },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/leggins/leggins-premium-marron.jpeg' },
        { nombre: 'Vinotinto', hex: '#880e4f', imagen: 'assets/images/leggins/leggins-premium-vinotinto.jpeg', agotado: true },
        { nombre: 'Azul', hex: '#0a3055', imagen: 'assets/images/leggins/leggins-premium-azul.jpeg',agotado:true  },
        { nombre: 'Rojo', hex: '#bd1111', imagen: 'assets/images/leggins/leggins-premium-rojo.jpeg' },
      ],
    },
    {
      id: 26, nombre: 'Chaqueta Deportiva Manga Larga', precio: 15, categoria: 'Chaquetas', icono: '🧥',
      imagen: 'assets/images/chaquetas/chaqueta-deportiva-larga-blanca.jpeg',
      colores: [
        { nombre: 'Blanco', hex: '#f5f5f5', imagen: 'assets/images/chaquetas/chaqueta-deportiva-larga-blanca.jpeg' },
        { nombre: 'Marrón', hex: '#6d4c41', imagen: 'assets/images/chaquetas/chaqueta-deportiva-larga-deportiva-marron.jpeg' },
      ],
    },
    {
      id: 50, nombre: 'Chaqueta Manga Corta', precio: 11, categoria: 'Chaquetas', icono: '🧥',
      imagen: 'assets/images/chaquetas/chaqueta-manga-corta-rosada.jpeg',
      colores: [
        { nombre: 'Rosada', hex: '#f48fb1', imagen: 'assets/images/chaquetas/chaqueta-manga-corta-rosada.jpeg' },
        { nombre: 'Negra', hex: '#1a1a1a', imagen: 'assets/images/chaquetas/chaqueta-manga-corta-negra.jpeg', agotado: true },
      ],
    },
    {
      id: 28, nombre: 'Leggins Musera Sport', precio: 17, categoria: 'Leggins', icono: '🩱',
      imagen: 'assets/images/leggins/leggins-musera-sport-negro.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#333333', imagen: 'assets/images/leggins/leggins-musera-sport-negro.jpeg' },
      ],
    },
    {
      id: 34, nombre: 'Leggins Premium Bota Campana', precio: 23, categoria: 'Leggins', icono: '🩱',
      imagen: 'assets/images/leggins/leggins-premiun-bota-campana-rojo.jpeg',
      colores: [
        { nombre: 'Rojo', hex: '#d32f2f', imagen: 'assets/images/leggins/leggins-premiun-bota-campana-rojo.jpeg', agotado: true },
        { nombre: 'Azul Oscuro', hex: '#27314d', imagen: 'assets/images/leggins/leggins-premiun-bota-campana-azul.jpeg' },
        { nombre: 'Gris', hex: '#9e9e9e', imagen: 'assets/images/leggins/leggins-premium-bota-campana-gris.jpeg' },
        { nombre: 'Morado', hex: '#7b5a86', imagen: 'assets/images/leggins/leggins-premium-bota-campana-morado.jpeg', agotado: true },
        { nombre: 'Negro', hex: '#1a1a1a', imagen: 'assets/images/leggins/leggins-premium-bota-campana-negro.jpeg', agotado: true },
      ],
    },

        {
      id: 54, nombre: 'Lencería', precio: 13, categoria: 'Lencería', icono: '🩱',
      imagen: 'assets/images/lenceria/lenceria-negro-pr.jpeg',
      colores: [
        { nombre: 'Negro', hex: '#151515', imagen: 'assets/images/lenceria/lenceria-negro-pr.jpeg' },
        { nombre: 'Azul', hex: '#2023d0', imagen: 'assets/images/lenceria/lenceria-azul.jpeg' },
        { nombre: 'Negr', hex: '#121111', imagen: 'assets/images/lenceria/lenceria-negra-br.jpeg' },
        { nombre: 'Rojo', hex: '#8a1333', imagen: 'assets/images/lenceria/lenceria-rojo.jpeg' },
        { nombre: 'Neg', hex: '#000000', imagen: 'assets/images/lenceria/lenceria-negra-ar.jpeg' },
        
      ],
      
    },

        {
      id: 55, nombre: 'Lencería', precio: 9, categoria: 'Lencería', icono: '🩱',
      imagen: 'assets/images/lenceria/lenceria-azul.jpeg',
      colores: [
        { nombre: 'Rojo', hex: '#8a1333', imagen: 'assets/images/lenceria/lenceria-vinotinto.jpeg' },
        { nombre: 'Mix', hex: '#8f8b8b', imagen: 'assets/images/lenceria/lenceria-mix.jpeg' },
      ],
      
    },
    {
      id: 58, nombre: 'Bolso', precio: 19, categoria: 'Bolsos', icono: '👜',
      imagen: 'assets/images/misc/bolso-rosado.jpeg',
      colores: [
        { nombre: 'Rosado', hex: '#f48fb1', imagen: 'assets/images/misc/bolso-rosado.jpeg' },
      ],
    },
  ];

  private carritoSubject = new BehaviorSubject<CartItem[]>([]);
  carrito$ = this.carritoSubject.asObservable();
  productos$ = new BehaviorSubject<Product[]>(this.productos);

  private notifSubject = new BehaviorSubject<{ msg: string; tipo: 'exito' | 'error' } | null>(null);
  notificacion$ = this.notifSubject.asObservable();

  agregarAlCarrito(product: Product): void {
    const current = this.carritoSubject.value;
    const color = product.colores[0];
    const existente = current.find(c => c.id === product.id && c.colorNombre === color?.nombre);
    if (existente) {
      existente.cantidad++;
      this.carritoSubject.next([...current]);
    } else {
      this.carritoSubject.next([...current, { ...product, cantidad: 1, colorNombre: color?.nombre ?? 'Único', colorHex: color?.hex ?? '#999', imagen: color?.imagen ?? product.imagen }]);
    }
    this.notifSubject.next({ msg: `${product.nombre} añadido al carrito`, tipo: 'exito' });
  }

  eliminarDelCarrito(id: number): void {
    const current = this.carritoSubject.value.filter(c => c.id !== id);
    this.carritoSubject.next(current);
  }

  actualizarCantidad(id: number, cantidad: number): void {
    if (cantidad < 1) { this.eliminarDelCarrito(id); return; }
    const current = this.carritoSubject.value;
    const item = current.find(c => c.id === id);
    if (item) {
      item.cantidad = cantidad;
      this.carritoSubject.next([...current]);
    }
  }

  limpiarCarrito(): void {
    this.carritoSubject.next([]);
    this.notifSubject.next({ msg: 'Carrito limpiado', tipo: 'exito' });
  }

  generarFactura(cliente: string, documento: string, pago: string): Invoice {
    const items = this.carritoSubject.value;
    const subtotal = items.reduce((s, c) => s + c.precio * c.cantidad, 0);
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    const ahora = new Date();
    const nro = `FAC-${ahora.getFullYear()}-${String(ahora.getMonth()+1).padStart(2,'0')}-${String(ahora.getDate()).padStart(2,'0')}-${Math.floor(Math.random()*9000)+1000}`;

    return { numero: nro, cliente, documento, pago, items, subtotal, iva, total, fecha: ahora };
  }
}
