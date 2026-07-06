import { Component, inject, OnInit } from '@angular/core';
import { ProductListComponent, Product } from './product-list-component/product-list-component';
import {LoggerService } from '../../services/logger-service';

@Component({
  selector: 'app-parent-child',
  imports: [ProductListComponent],
  templateUrl: './parent-child-component.html',
  styleUrl: './parent-child-component.css',
})
export class ParentChildComponent implements OnInit {
  totalPrice: number = 0;
  private logger: LoggerService = inject(LoggerService);
  onChanged(product: Product) {
    this.totalPrice += product.price;
    this.logger.log(product.name + ': ' + product.price);
  }
  ngOnInit(): void {
    this.logger.log('Логирование через функцию inject() работает!');
  }
}
