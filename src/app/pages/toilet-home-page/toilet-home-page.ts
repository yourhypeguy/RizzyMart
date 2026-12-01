
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FoodItems } from '../../component/food-items/food-items';
import { RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { Product as ProductModel } from '../../models/product';

@Component({
  selector: 'app-toilet-home-page',
  imports: [CommonModule, FoodItems, RouterLink],
  templateUrl: './toilet-home-page.html',
  styleUrl: './toilet-home-page.css',
})
export class ToiletHomePage implements OnInit {

  products: ProductModel[] = [];

  constructor(private productService: Product) {}

  ngOnInit() {
    this.productService.getProducts('Toiletries').subscribe(products => {
      this.products = products;
      console.log('Toiletries products received:', products);
    });
  }

}
