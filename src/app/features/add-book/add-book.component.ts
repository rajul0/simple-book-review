import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from '@core/models/book.model';
import { BookService } from '@core/services/book.service';

@Component({
  selector: 'app-add-book',
  imports: [FormsModule],
  templateUrl: './add-book.component.html',
  styleUrl: './add-book.component.css',
})
export class AddBookComponent {
  books: Book[] = [];
  newBook: Partial<Book> = {
    name: '',
    year: new Date().getFullYear(),
  };

  constructor(private bookService: BookService) {}

  addBook() {
    if (this.newBook.name && this.newBook.year) {
      const newBook: Book = {
        id: Date.now().toString(),
        name: this.newBook.name,
        year: this.newBook.year,
        reviews: [],
      };

      this.bookService.addBook(newBook);
      this.books = this.bookService.getBooks();
      window.alert(
        `Book successfully added! ✅\n\n` +
          `Name: ${newBook.name}\n` +
          `Year: ${newBook.year}`
      );

      this.newBook = { name: '', year: new Date().getFullYear() };
    }
  }
}
