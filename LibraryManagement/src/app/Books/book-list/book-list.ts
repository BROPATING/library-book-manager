import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BookService } from '../../Services/book-service';
import { Book } from '../../Models/book-model';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { BookCard } from '../book-card/book-card';
import { AuthService } from '../../Services/auth-service';
import { BookForm } from '../../Librarian/manage-books/book-form/book-form';
import { RoleDir } from '../../Shared/Directives/role-dir';
import { IssueService } from '../../Services/issue-service';
/**
 * @component BookList
 * @description The primary catalog view for the library. Supports searching, 
 * category filtering, and administrative actions (Add/Edit/Delete) for librarians,
 * while allowing users to browse and borrow books.
 */
@Component({
  selector: 'app-book-list',
  imports: [FormsModule, CommonModule, AsyncPipe, BookCard, BookForm, RoleDir],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  bookModel: Book[] = [];
  issService = inject(IssueService);
  bookService = inject(BookService);
  authService = inject(AuthService);
  renderer = inject(Renderer2);
  @ViewChild('mainContainer') mainContainer!: ElementRef;
  @ViewChild('modalOverlay') modalOverlay!: ElementRef;
  selectedBook: Book | null = null;
  // Search Parameters
  searchText: string = "";

  book$ !: Observable<Book[]>;
  categories$!: Observable<string[]>;

  userRole: string = "";

  ngOnInit(): void {

    this.book$ = this.bookService.books$;
    this.categories$ = this.bookService.getCategory();
    const currentUser = this.authService.getUser();
    this.userRole = currentUser?.role || 'user';
    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.bookModel = [...data];
        console.log(data);
      },
      error: (Err) => {
        console.log(Err);
      }
    })
  }
 
  /**
   * Help to search by id, name, category direct book to service and again reset to empty or null
   */
  onSearch() {
    this.bookService.searchBy(this.searchText).subscribe({
      next: (results) => {
        console.log('Search successful:', results);
        // The BehaviorSubject in your service will now update the 'book$' observable
      },
      error: (err) => console.error('Search failed:', err)
    });
  }

  onCategoryChange(event: Event) {
    const category = (event.target as HTMLSelectElement).value;
    if (category) {
      // Re-use your search logic but specifically for the category
      this.bookService.searchBy(category).subscribe();
    } else {
      this.bookService.getBooks().subscribe();
    }
  }

  refreshData() {
    this.bookService.getBooks();
  }

  // Actions
  onEditBook(book: Book) {
    this.selectedBook = book;
    this.openAddBookModal();
  }

  onDeleteBook(id: number) {
    this.bookService.deleteBook(id).subscribe({
      next: () => {
        console.log('Book deleted');
        this.refreshData();
      },
      error: (err) => console.log("Error: ", err)
    });
  }

  // @ViewChild Implementation
  openAddBookModal() {
    this.renderer.removeClass(this.modalOverlay.nativeElement, 'hidden');
    this.renderer.addClass(this.mainContainer.nativeElement, 'blurred-bg');
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
  }

  closeModal() {
    this.renderer.addClass(this.modalOverlay.nativeElement, 'hidden');
    this.renderer.removeClass(this.mainContainer.nativeElement, 'blurred-bg');
    this.renderer.removeStyle(document.body, 'overflow');

    this.selectedBook = null;
    this.refreshData();
  }

  onAddBook(id: number) {
    this.issService.issueBook(id).subscribe({
      next: () => {
        console.log("Suucessfully Book Borrowed");
        this.bookService.getBooks().subscribe();
      },
      error: (err) => console.log('Borrowing failed ', err)
    });
  }
}
