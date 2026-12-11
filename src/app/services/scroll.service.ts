import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  catalogoScroll = 0;
  restaurarCatalogo = false;
}
