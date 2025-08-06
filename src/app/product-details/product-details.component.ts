import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  products:any[]=[];
  quantity!:number;
  id!:number;
name!:string;
price!:string;
description!:string;
image!:string;
  constructor(private productService:ProductService,private route:Router,private activateRoute:ActivatedRoute) { }

  ngOnInit(): void {
    this.activateRoute.queryParams.subscribe((parms)=>{  
      console.log(parms);
      this.name=parms['name'];
      this.id=parms['id'];
      this.price=parms['price']; 
      this.description = parms['description'];
      this.image = parms['image']
        this.products.push({...parms,parms});
      console.log(this.products);
  });
}

}
