import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

private productUrl='https://fakestoreapi.com/products';
  constructor(private http:HttpClient) { }
getProducts(){
  return this.http.get<any[]>(this.productUrl);
}
}
