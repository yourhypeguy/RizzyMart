import { Component, signal, OnInit, OnDestroy, NgZone, Inject } from '@angular/core';
import { CommonModule,isPlatformBrowser } from '@angular/common';  
import { PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../services/product';
import { Product as ProductModel } from '../../models/product';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-best-selling-container',
  imports: [CommonModule, ],
  templateUrl: './best-selling-container.html',
  styleUrl: './best-selling-container.css',
})
export class BestSellingContainer implements OnInit, OnDestroy {
  //list of products
products: ProductModel[] = [];

//track which product is showing
currentIndex = signal(0);

//interval reference (IMPORTANT FOR STOPPING MEMORY LEAKS)
intervalId: any;

constructor(private ngZone: NgZone, @Inject(PLATFORM_ID) private platformId: Object, private productService: Product, private router: Router,private cartService: Cart) {}

ngOnInit() {
  this.productService.getBestSellers().subscribe({
    next: (products) => {
      this.products = products;
      console.log('Best Selling Products:', products);

      if (this.products.length > 0) {
        this.startAutoSlide();
      }
    },
    error: (error) => {
      console.error('Failed to fetch products:', error);
    }
  });
}

ngOnDestroy() {
  if (this.intervalId) {
    clearInterval(this.intervalId);
  }
}

//automatically change product every 3 seconds
startAutoSlide() {
  this.ngZone.runOutsideAngular(() => {
    this.intervalId = setInterval(() => {
      this.nextProduct();
    }, 3000);
  });
}

//move to next product
nextProduct() {
this.currentIndex.update(i => (i + 1) % this.products.length);
}

//arrow to previous product
prevProduct() {
  this.currentIndex.update(i => (i - 1 + this.products.length) % this.products.length); 
}

openProduct() {
  const selectedProduct = this.products[this.currentIndex()];

  this.router.navigate(['/product-page', selectedProduct._id]);
}

addToCart() {
  const selectedProduct = this.products[this.currentIndex()];

  this.cartService.addToCart(selectedProduct);
}


}
