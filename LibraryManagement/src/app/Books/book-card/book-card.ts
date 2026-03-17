import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Book } from '../../Models/book-model';
import { BookService } from '../../Services/book-service';
import { RouterLink } from '@angular/router';
import { Issue } from '../../Models/issue-model';
import { Highlight } from '../../Shared/Directives/highlight';
import { RoleDir } from "../../Shared/Directives/role-dir";
/**
 * @component BookCard
 * @description A reusable presentational component that displays individual book details.
 * It supports different action sets (edit, delete, add to cart) based on the user's role 
 * and notifies parent components of user interactions via EventEmitters.
 */
@Component({
  selector: 'app-book-card',
  imports: [RouterLink, Highlight, RoleDir],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css',
})
export class BookCard {
  bookService = inject(BookService);
  @Input() currentBook !: Book;
  @Input() role: string = 'user';

  @Output() edit = new EventEmitter<Book>();
  @Output() delete = new EventEmitter<number>();
  @Output() add = new EventEmitter<number>();
  // @Input() currentBook?: Pick<Book, 'id' | 'title' | 'author' | 'isbn'>;

  /**
   * Handles the Edit button click event.
   * Prevents event bubbling to ensure parent container clicks aren't triggered.
   * @param {Event} event - The DOM click event.
   */
  editBtn(event: Event) {
    event.stopPropagation(); 
    this.edit.emit(this.currentBook);
  }

  /**
   * Handles the Delete button click event.
   * Prevents event bubbling and notifies parent to delete by ID.
   * @param {Event} event - The DOM click event.
   */
  delBtn(event: Event) {
    event.stopPropagation();
    this.delete.emit(this.currentBook.id);
  }

  /**
   * Handles the Add (Borrow) button click event.
   * Prevents event bubbling and notifies parent to process the borrowing request.
   * @param {Event} ev - The DOM click event.
   */
  addBtn(ev:Event){
    ev.stopPropagation();
    this.add.emit(this.currentBook.id);
  }

}
