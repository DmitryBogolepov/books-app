import { createReducer, on } from '@ngrx/store';
import { addBook, deleteBook, toggleRead, loadBooksSuccess } from './books.actions';
import { Book } from './books.models';

export interface BooksState {
  books: Book[];
}

export const initialState: BooksState = {
  books: []
};

export const booksReducer = createReducer(
  initialState,

  on(loadBooksSuccess, (state, { books }) => ({
    ...state,
    books
  })),

  on(addBook, (state, { title }) => ({
    ...state,
    books: [
      ...state.books,
      { id: crypto.randomUUID(), title, isRead: false }
    ]
  })),

  on(toggleRead, (state, { id }) => ({
    ...state,
    books: state.books.map(b =>
      b.id === id ? { ...b, isRead: !b.isRead } : b
    )
  })),

  on(deleteBook, (state, { id }) => ({
    ...state,
    books: state.books.filter(b => b.id !== id)
  }))
);
