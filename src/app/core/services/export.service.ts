import { Injectable } from '@angular/core';
import { Book } from '@core/models/book.model';

@Injectable({ providedIn: 'root' })
export class ExportService {
  exportBooksToJSON(books: Book[]) {
    const cleanedBooks = books.map((book) => ({
      name: book.name,
      year: book.year,
      reviews: (book.reviews || []).map((review) => ({
        email: review.email,
        note: review.note,
        star: review.star,
        createdAt: review.createdAt,
      })),
    }));
    try {
      const dataStr = JSON.stringify(cleanedBooks, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `books_info_${new Date().toISOString()}.json`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export failed:', err);
      alert('Failed to export books data.');
    }
  }
}
