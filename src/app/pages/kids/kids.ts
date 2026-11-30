import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FoodItems } from '../../component/food-items/food-items';
import { RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { Product as ProductModel } from '../../models/product';
@Component({
  selector: 'app-kids',
  imports: [CommonModule, FoodItems, RouterLink],
  templateUrl: './kids.html',
  styleUrl: './kids.css',
})
export class Kids implements OnInit {

  products: ProductModel[] = [];

  constructor(private productService: Product) {}

  ngOnInit() {
    this.productService.getProducts('Kids').subscribe(products => {
      this.products = products;
      console.log('Kids products received:', products);
    });
  }

}
