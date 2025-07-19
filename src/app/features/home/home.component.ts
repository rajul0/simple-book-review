import { Component } from '@angular/core';
import { AddBookComponent } from '../add-book/add-book.component';
import { ReviewBookComponent } from '../review-book/review-book.component';

@Component({
  selector: 'app-home',
  imports: [AddBookComponent, ReviewBookComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
