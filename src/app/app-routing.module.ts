import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartComponent } from './cart/cart.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { ProductComponent } from './product/product.component';
import {MatPaginatorModule} from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { PaymentComponent } from './payment/payment.component';
const routes: Routes = [
  {
    path:'product',
    component : ProductComponent
  },
  {
    path:'cart/:id',
    component : CartComponent
  },
  {
    path:'product-details/:id',
    component :  ProductDetailsComponent
  },
  {
    path :'payment',
    component : PaymentComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [
    RouterModule,
    MatPaginatorModule,
    FormsModule
  ]
})
export class AppRoutingModule { }
