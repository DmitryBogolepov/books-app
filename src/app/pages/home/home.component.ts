import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { BooksService } from '../../core/services/book.service';
import { selectAllBooks } from '../../store/books/books.selectors';
import { addBook, deleteBook, loadBooksSuccess, toggleRead } from '../../store/books/books.actions';
import { BookItemComponent } from '../../books/book-item/book-item.component';
import { Observable, BehaviorSubject, combineLatest, map } from 'rxjs';
import { Book } from '../../store/books/books.models';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, BookItemComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  // store данные
  books$!: Observable<Book[]>;

  // поиск
  searchTerm$ = new BehaviorSubject<string>(''); // поток поисковой строки
  searchTerm = ''; // переменная для ngModel

  // фильтрованные книги
  filteredBooks$!: Observable<Book[]>;

  newTitle = '';
  isDark = false;

  constructor(
    private store: Store,
    private booksService: BooksService
  ) {}

  ngOnInit() {
    // Загружаем книги
    this.books$ = this.store.select(selectAllBooks);

    this.booksService.getBooks().subscribe(books => {
      this.store.dispatch(loadBooksSuccess({ books }));
    });

    // ФИЛЬТРАЦИЯ ПО НАЗВАНИЮ
    this.filteredBooks$ = combineLatest([
      this.books$,
      this.searchTerm$
    ]).pipe(
      map(([books, term]) => {
        const q = term.trim().toLowerCase();
        if (!q) return books;
        return books.filter(book =>
          book.title.toLowerCase().includes(q)
        );
      })
    );
  }

  onSearchChange(value: string) {
    this.searchTerm = value;
    this.searchTerm$.next(value);
  }

  add() {
    if (!this.newTitle.trim()) return;
    this.store.dispatch(addBook({ title: this.newTitle }));
    this.newTitle = '';
  }

  toggle(id: string) {
    this.store.dispatch(toggleRead({ id }));
  }

  delete(id: string) {
    this.store.dispatch(deleteBook({ id }));
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark', this.isDark);
  }
}
