/*
* File: app.routes.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/E
* Date: 2026-04-05
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { AboutComponent } from './about/about.component';
import { ProductsComponent } from './products/products.component';
import { NopageComponent } from './nopage/nopage.component';

export const routes: Routes = [
    { path:'', component: HomeComponent },
    { path:'home', component: HomeComponent },
    { path:'login', component: LoginComponent },
    { path:'about', component: AboutComponent },
    { path:'products', component: ProductsComponent },
    { path:'**', component: NopageComponent }

];
