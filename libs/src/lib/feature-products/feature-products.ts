import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsApiService, Product } from '@org/products-api';

@Component({
  standalone: true,
  selector: 'org-feature-products',
  imports: [CommonModule, RouterModule],
  templateUrl: './feature-products.html',
  styleUrl: './feature-products.css',
})
export class FeatureProductsComponent implements OnInit {
  products: Product[] = [];

  constructor(private productsApi: ProductsApiService) {}

  ngOnInit(): void {
    this.productsApi.getProducts().subscribe(products => {
      this.products = products;
    });
  }
}
