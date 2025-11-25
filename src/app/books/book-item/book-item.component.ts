import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../store/books/books.models';

@Component({
  selector: 'app-book-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: './book-item.component.html',
  styleUrls: ['./book-item.component.scss']
})
export class BookItemComponent {

  @Input() book!: Book;
  @Output() toggle = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

}
