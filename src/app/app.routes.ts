import { Routes } from '@angular/router';
import { About } from './about/about';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { HomeComponent } from './home/home';
import { NgModule } from '@angular/core';

export const routes: Routes = [
   
    {
        path:'',
        component: HomeComponent,
        pathMatch: 'full'
    },
    {
        path:'about',
        component: About
    },
    {
        path:'product',
        component: Product
    },
    {
        path:'contact',
        component: Contact
    },
    
];

// @NgModule({
//     imports: [RouterModule.forRoot(routes)],
//     exports: [RouterModule]
// })
export class AppRoutingModule { }