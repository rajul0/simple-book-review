import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Book } from '@core/models/book.model';
import { Review } from '@core/models/review.model';
import { BookService } from '@core/services/book.service';
import { ExportService } from '@core/services/export.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-review-book',
  imports: [CommonModule, FormsModule],
  templateUrl: './review-book.component.html',
  styleUrl: './review-book.component.css',
})
export class ReviewBookComponent implements OnInit, OnDestroy {
  @ViewChild('reviewFormRef') reviewFormRef!: NgForm;
  books: Book[] = [];
  selectedBook: Book | null = null;
  stars: number[] = [5, 4, 3, 2, 1];
  imageErrorMap: { [bookId: string]: boolean } = {};

  reviewForm: Review = {
    email: '',
    note: '',
    star: 0,
    createdAt: new Date(),
  };

  private destroy$ = new Subject<void>();

  constructor(
    private bookService: BookService,
    private exportService: ExportService
  ) {}

  ngOnInit(): void {
    this.bookService.books$
      .pipe(takeUntil(this.destroy$))
      .subscribe((books) => {
        this.books = books;
      });

    this.bookService.selectedBook$
      .pipe(takeUntil(this.destroy$))
      .subscribe((book) => {
        this.selectedBook = book;
      });
  }

  selectBook(book: Book): void {
    this.bookService.setSelectedBook(book);
  }

  get sortedReviews() {
    return [...(this.selectedBook?.reviews ?? [])].sort(
      (a, b) =>
        new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  exportBooks(): void {
    this.exportService.exportBooksToJSON(this.books);
  }

  submitReview(): void {
    // Cek apakah form valid dan book dipilih
    if (!this.selectedBook || this.reviewFormRef.invalid) {
      this.reviewFormRef.control.markAllAsTouched();
      return;
    }

    const reviewCopy: Review = {
      ...this.reviewForm,
      createdAt: new Date(),
    };

    this.selectedBook.reviews.push(reviewCopy);

    this.bookService.saveReview(
      this.selectedBook.id,
      this.selectedBook.reviews
    );
    this.reviewForm = {
      email: '',
      note: '',
      star: 0,
      createdAt: new Date(),
    };

    window.alert(
      `Review submitted successfully! 👌\n\n` +
        `Book: ${this.selectedBook.name} (${this.selectedBook.year})\n` +
        `Email: ${reviewCopy.email}\n` +
        `Note: ${reviewCopy.note}\n` +
        `Star: ${reviewCopy.star} ⭐\n` +
        `Time: ${reviewCopy.createdAt.toLocaleString()}`
    );
    this.reviewFormRef.resetForm();
  }

  onImageError(bookId: string) {
    this.imageErrorMap[bookId] = true;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
