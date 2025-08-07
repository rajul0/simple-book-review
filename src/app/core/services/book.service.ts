import { Injectable } from '@angular/core';
import { DEFAULT_BOOKS } from '../data/default-books.data';
import { Book } from '@core/models/book.model';
import { Review } from '@core/models/review.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private books = new BehaviorSubject<Book[]>(
    DEFAULT_BOOKS.map((book) => ({
      ...book,
      reviews: [],
    }))
  );
  books$ = this.books.asObservable();

  private selectedBookSubject = new BehaviorSubject<Book | null>(null);
  selectedBook$ = this.selectedBookSubject.asObservable();

  getBooks(): Book[] {
    return this.books.value;
  }

  addBook(book: Book) {
    const updated = [book, ...this.books.value];
    this.books.next(updated);
  }

  saveReview(bookId: string, reviews: Review[]): void {
    const updatedBooks = this.books.value.map((book) =>
      book.id === bookId ? { ...book, reviews } : book
    );
    this.books.next(updatedBooks);
  }

  setSelectedBook(book: Book): void {
    const current = this.selectedBookSubject.value;
    const isSame = current?.id === book.id;
    this.selectedBookSubject.next(isSame ? null : book);
  }
}
