import { Routes } from '@angular/router';
import { ProductsComponent } from './products';
import { ProductDetail } from './product-detail';
import { TasksComponent } from './tasks/tasks.component';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  { path: 'products/:id', component: ProductDetail },
  { path: 'tasks', component: TasksComponent },
];
