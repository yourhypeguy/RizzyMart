import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';
import { FoodItems } from '../../component/food-items/food-items';
import { Product as ProductModel } from '../../models/product';
import { Product } from '../../services/product';

@Component({
  selector: 'app-house-hold-main-page',
  imports: [CommonModule, FoodItems],
  templateUrl: './house-hold-main-page.html',
  styleUrl: './house-hold-main-page.css',
})
export class HouseHoldMainPage implements OnInit {

  ngOnInit() {
    this.productService.getProducts('Household').subscribe(products => {
      this.products = products;

      this.cdr.markForCheck();

      console.log('Household products received:', products);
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

    if (this.selectedSubcategory === subcategory) {
      return;
    }

    this.subcategoryHistory.push(this.selectedSubcategory);

    this.selectedSubcategory = subcategory;
  }
}