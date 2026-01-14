import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class ProductsComponent {
  products = [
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
}
