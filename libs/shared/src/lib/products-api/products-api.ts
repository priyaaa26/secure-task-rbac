import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsApiService {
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

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(this.products.find(p => p.id === id));
  }
}
