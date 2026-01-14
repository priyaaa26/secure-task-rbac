import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

@Component({
  standalone: true,
  selector: 'app-product-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  productId!: number;
  product?: Product;

  // TEMP mock data (later this comes from API)
  private products: Product[] = [
    {
      id: 1,
      name: 'Veteran Backpack',
      description: 'Rugged backpack built for daily missions.',
      price: 79.99,
    },
    {
      id: 2,
      name: 'Tactical Boots',
      description: 'Comfort and durability for long hours.',
      price: 129.99,
    },
    {
      id: 3,
      name: 'Fitness Tracker',
      description: 'Track health and performance.',
      price: 59.99,
    },
  ];

  constructor(private route: ActivatedRoute) {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}
