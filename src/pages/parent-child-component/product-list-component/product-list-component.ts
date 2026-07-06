import { Component, EventEmitter, Output } from '@angular/core';
import { ProductItemComponent } from './product-item-component/product-item-component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [ProductItemComponent, FormsModule],
  templateUrl: './product-list-component.html',
  styleUrl: './product-list-component.css',
})
export class ProductListComponent {
  constructor() {}
  public addedName: string = '';
  public addedPrice: number = 0;
  public products: Product[] = [  ];
  @Output() onChanged = new EventEmitter<Product>();

  add(name: string, price: number) {
    this.products.push({ name, price });
    this.onChanged.emit({name: name, price: price});
  }
}
export interface Product {
  name: string;
  price: number;
}
