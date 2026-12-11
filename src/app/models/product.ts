export interface ColorVariant {
  nombre: string;
  hex: string;
  imagen: string;
  agotado?: boolean;
}

export interface Product {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  icono: string;
  imagen: string;
  colores: ColorVariant[];
  imagenes?: string[];
}
