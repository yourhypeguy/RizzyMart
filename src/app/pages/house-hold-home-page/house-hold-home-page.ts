import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FoodItems } from '../../component/food-items/food-items';
import { RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { Product as ProductModel } from '../../models/product';

@Component({
  selector: 'app-house-hold-home-page',
  imports: [CommonModule, FoodItems, RouterLink],
  templateUrl: './house-hold-home-page.html',
  styleUrl: './house-hold-home-page.css',
})
export class HouseHoldHomePage implements OnInit {

  products: ProductModel[] = [];

  constructor(private productService: Product) {}

  ngOnInit() {
    this.productService.getProducts('Household').subscribe(products => {
      this.products = products;
      console.log('Household products received:', products);
    });
  }

}