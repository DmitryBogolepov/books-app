import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';
import { Book } from '../../store/books/books.models';

@Injectable({ providedIn: 'root' })
export class BooksService {

  private books: Book[] = [
    { id: '1', title: 'Гарри Поттер', isRead: false },
    { id: '2', title: 'Властелин колец', isRead: true },
    { id: '3', title: '1984', isRead: false }
  ];

  getBooks() {
    return of(this.books).pipe(delay(300));
  }
}
