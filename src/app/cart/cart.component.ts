import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { reduce } from 'rxjs';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  products: any[] = [];
  id!: number;
  name!: string;
  price!: string;
  constructor(
    private prdService: ProductService,
    private route: Router,
    private activateRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.activateRoute.queryParams.subscribe((parms) => {
      this.products = JSON.parse(localStorage.getItem('product') ?? '[]');
      console.log(parms);
      this.name = parms['name'];
      this.id = parms['id'];
      this.price = parms['price'];
      this.products.push(parms);
      localStorage.setItem('product', JSON.stringify(this.products));
      console.log(this.products);
    });
  }

  remove(id: number) {
    console.log(id, this.products)
    this.products = this.products.filter((obj) => obj.id !== id);
    localStorage.setItem('product', JSON.stringify(this.products));
  }
}
