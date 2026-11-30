import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common'; 
import { FoodItems } from '../../component/food-items/food-items';
import { Product as ProductModel } from '../../models/product';
import { Product } from '../../services/product';



@Component({
  selector: 'app-food-main-page',
  imports: [CommonModule, FoodItems, ],
  templateUrl: './food-main-page.html',
  styleUrl: './food-main-page.css',
})
export class FoodMainPage implements OnInit {
  ngOnInit() {
  this.productService.getProducts('Food').subscribe(products => {
    this.products = products;

    this.cdr.markForCheck();

    console.log('Food products received:', products);
  });
}

  constructor(
  private location: Location,
  private productService: Product,
  private cdr: ChangeDetectorRef
) {}

  goBack() {
  if (this.subcategoryHistory.length > 0) {
    this.selectedSubcategory = this.subcategoryHistory.pop()!;
  } else {
    this.location.back();
  }
}

  products: ProductModel[] = [];

  selectedSubcategory: string | null = null;

  subcategoryHistory: (string | null)[] = [];

get filteredProducts(): ProductModel[] {
  if (!this.selectedSubcategory) {
    return this.products;
  }

  return this.products.filter(
    product => product.subcategory === this.selectedSubcategory
  );
}

selectSubcategory(subcategory: string) {

  // Ignore clicks on the already selected category
  if (this.selectedSubcategory === subcategory) {
    return;
  }

  this.subcategoryHistory.push(this.selectedSubcategory);

  this.selectedSubcategory = subcategory;
}
}
