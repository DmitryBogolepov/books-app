import { createAction, props } from '@ngrx/store';
import { Book } from './books.models';

export const loadBooksSuccess = createAction(
  '[Books] Load Books Success',
  props<{ books: Book[] }>()
);

export const addBook = createAction(
  '[Books] Add Book',
  props<{ title: string }>()
);

export const toggleRead = createAction(
  '[Books] Toggle Read',
  props<{ id: string }>()
);

export const deleteBook = createAction(
  '[Books] Delete Book',
  props<{ id: string }>()
);
