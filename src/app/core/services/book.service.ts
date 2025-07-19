import { Injectable } from '@angular/core';
import { DEFAULT_BOOKS } from '../data/default-books.data';
import { Book } from '@core/models/book.model';
import { Review } from '@core/models/review.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private books: Book[] = DEFAULT_BOOKS.map((book) => ({
    ...book,
    reviews: [],
  }));
  private selectedBookSubject = new BehaviorSubject<Book | null>(null);
  selectedBook$ = this.selectedBookSubject.asObservable();

  getBooks(): Book[] {
    return this.books;
  }

  addBook(book: Book) {
    this.books.unshift(book);
  }

  saveReview(bookId: string, reviews: Review[]): void {
    const book = this.books.find((b) => b.id === bookId);
    if (book) {
      book.reviews = reviews;
    }
  }
  setSelectedBook(book: Book): void {
    const current = this.selectedBookSubject.value;

    if (current?.id === book.id) {
      this.selectedBookSubject.next(null);
    } else {
      this.selectedBookSubject.next(book);
    }
  }
}
