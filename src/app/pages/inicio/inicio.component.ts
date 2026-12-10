import { Component } from '@angular/core';
import { CatalogoComponent } from '../../components/catalogo/catalogo.component';
import { ContactoComponent } from '../../components/contacto/contacto.component';

@Component({
  selector: 'app-inicio',
  imports: [CatalogoComponent, ContactoComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss',
})
export class InicioComponent {}
