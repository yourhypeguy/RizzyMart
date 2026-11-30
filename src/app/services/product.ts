import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product as ProductModel } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private apiUrl = 'http://localhost:3000/products';
   constructor(private http: HttpClient) {}
getProducts(category: string) {
  return this.http.get<ProductModel[]>(this.apiUrl + '?category=' + category);
}

getAllProducts() {
  return this.http.get<ProductModel[]>(this.apiUrl);
}

getBestSellers() {
  return this.http.get<ProductModel[]>(`${this.apiUrl}/best-sellers`);
}

getProductById(id: string) {
  return this.http.get<ProductModel>(`${this.apiUrl}/${id}`);
}


}
