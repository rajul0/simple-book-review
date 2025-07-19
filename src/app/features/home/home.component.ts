import { Component } from '@angular/core';
import { AddItemComponent } from '../add-item/add-item.component';
import { ReviewBookComponent } from '../review-book/review-book.component';

@Component({
  selector: 'app-home',
  imports: [AddItemComponent, ReviewBookComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
