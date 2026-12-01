
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FoodItems } from '../../component/food-items/food-items';
import { Product } from '../../services/product';
import { Product as ProductModel } from '../../models/product';

@Component({
  selector: 'app-kids-main-page',
  imports: [CommonModule, FoodItems],
  templateUrl: './kids-main-page.html',
  styleUrl: './kids-main-page.css',
})
export class KidsMainPage implements OnInit {

  products: ProductModel[] = [];

  selectedSubcategory: string | null = null;
  subcategoryHistory: (string | null)[] = [];

  constructor(
    private location: Location,
    private productService: Product,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.productService.getProducts('Kids').subscribe(products => {
      this.products = products;
      this.cdr.markForCheck();
    });
  }


goBack() {
  if (this.subcategoryHistory.length > 0) {
    this.selectedSubcategory = this.subcategoryHistory.pop()!;
  } else {
    this.location.back();
  }
}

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
