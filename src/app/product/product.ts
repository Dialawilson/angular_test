import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
  imports:[CurrencyPipe, DatePipe, TitleCasePipe]
})
export class Product {
  amount!: string | number;
  date!: Date;
  title!: string ;

  onNameChange(value: string){
    this.title = value
  }
  onAmountChange(value: string){
    this.amount = value
  }
  onDateChange(value: string){
    this.date = new Date(value)
  }

}
