import { createSelector, createFeatureSelector } from '@ngrx/store';
import { BooksState } from './books.reducer';

export const selectBooksState =
  createFeatureSelector<BooksState>('books');

export const selectAllBooks = createSelector(
  selectBooksState,
  (state) => state.books
);
