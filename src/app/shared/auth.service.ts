/*
* File: auth.service.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/E
* Date: 2021-09-03
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // HttpClient injektálása
  http = inject(HttpClient);

  login(data: any) {
    // FONTOS: Az URL végén ne legyen felesleges szóköz vagy dupla perjel!
    const url = 'http://localhost:8000/api/login';
    
    // POST kérést küldünk a megadott adatokkal
    return this.http.post(url, data);
  }

  loginSuccess() {
    // Ide jön a belépés utáni logika (pl. állapottöltés)
    console.log('Sikeresen bejelentkezve a Service szerint is.');
  }
}