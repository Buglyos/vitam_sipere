/*
* File: products.service.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/E
* Date: 2026-04-05
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  http=inject(HttpClient)
  host=environment.apiHost

  getProducts() {
    const url=this.host + 'products'
    return this.http.get(url)
    
  }
}
