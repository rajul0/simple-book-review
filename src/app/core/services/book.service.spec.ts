import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BookService } from './book.service';
import { Book } from '@core/models/book.model';
import { Review } from '@core/models/review.model';

describe('BookService', () => {
  let service: BookService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return books with empty reviews', () => {
    const books = service.getBooks();
    expect(Array.isArray(books)).toBeTrue();
    books.forEach((book) => {
      expect(book.reviews).toEqual([]);
    });
  });

  it('should add a new book to the beginning of the list', () => {
    const initialBooks = service.getBooks().length;

    const newBook: Book = {
      id: 'new-id',
      name: 'New Book',
      year: 2025,
      image: 'new.jpg',
      reviews: [],
    };

    service.addBook(newBook);
    const books = service.getBooks();

    expect(books.length).toBe(initialBooks + 1);
    expect(books[0]).toEqual(newBook);
  });

  it('should save reviews to the correct book', () => {
    const book = service.getBooks()[0];

    const newReviews: Review[] = [
      {
        email: 'test@example.com',
        note: 'Great!',
        star: 5,
        createdAt: new Date(),
      },
    ];

    service.saveReview(book.id, newReviews);

    const updatedBook = service.getBooks().find((b) => b.id === book.id);
    expect(updatedBook?.reviews).toEqual(newReviews);
  });

  it('should set selected book and toggle if same book is selected again', fakeAsync(() => {
    const book = service.getBooks()[0];
    const emittedValues: (Book | null)[] = [];

    service.selectedBook$.subscribe((b) => emittedValues.push(b));

    service.setSelectedBook(book);
    tick();
    expect(emittedValues[emittedValues.length - 1]).toEqual(book);

    service.setSelectedBook(book);
    tick();
    expect(emittedValues[emittedValues.length - 1]).toBeNull();
  }));
});
