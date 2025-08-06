import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
// import {PageEvent} from '@angular/material';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
 products:any[]=[];
p:any;
  constructor(private prdService:ProductService) { }

  ngOnInit(): void {
    this.prdService.getProducts().subscribe((res)=>{
      console.log(res);
      this.products=res;
      console.log(this.products);
    });
  }
  // Mat Paginator********************************************************
  // length = 100;
  // pageSize = 10;
  // pageSizeOptions = [5, 10, 25, 100];

  // MatPaginator Output
  // pageEvent:PageEvent;

  // setPageSizeOptions(setPageSizeOptionsInput: string) {
  //   this.pageSizeOptions = setPageSizeOptionsInput.split(',').map(str => +str);
  // }
  // ng-x paginator********************************************************************************

}
    


