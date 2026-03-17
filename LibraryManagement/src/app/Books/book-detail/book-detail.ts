import { Component, inject, OnInit } from '@angular/core';
import { BookService } from '../../Services/book-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router'; // Added RouterLink
import { Book } from '../../Models/book-model';
import { Observable } from 'rxjs';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ConfirmDialog } from "../../Shared/OtherComponent/confirm-dialog/confirm-dialog"; // Added AsyncPipe
import { IssueService } from '../../Services/issue-service';
/**
 * @component BookDetail
 * @description Provides a comprehensive view of a single book's metadata.
 * Facilitates the book borrowing process through a managed confirmation workflow
 * and integrates with the IssueService for transaction handling.
 */
@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [AsyncPipe, RouterLink, DatePipe, ConfirmDialog], // Must import these to use them in HTML
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit {
  bookService = inject(BookService);
  issService = inject(IssueService);
  route = inject(ActivatedRoute);
  books : Book[] =[];
  book$!: Observable<Book[]>;

  // Confirm Box
  showConfirm = false;
  selectedBookId: number | null = null;
  confirmMsg = "Are you sure you want to borrow this book?";

  ngOnInit(): void {
    this.book$ = this.bookService.books$;
    const id = this.route.snapshot.paramMap.get('id');

    if(id) {
      this.bookService.getDetails(id).subscribe({
        next:(data) =>{this.books = [data],
          console.log("Book data", data);
        },
        error:(err)=>{console.log(err)}
      });
    }
  }

  /**
   * Borrow / Issue Books
   */
  borrowBook(bookId: number) {
    this.issService.issueBook(bookId).subscribe({
      next: () => {console.log("Suucessfully Book Borrowed");
        this.bookService.getBooks().subscribe();
      },
      error: (err) => console.log('Borrowing failed ', err)
    });
  }

  // Triggered by the button in HTML
  openConfirm(bookId: number) {
    this.selectedBookId = bookId;
    this.showConfirm = true;
  }

  // Triggered by the @Output() 'confirmed' from the Dialog
  onConfirmBorrow() {
    if (this.selectedBookId) {
      this.issService.issueBook(this.selectedBookId).subscribe({
        next: () => {
          console.log("Successfully Book Borrowed");
          this.bookService.getBooks().subscribe();
          this.showConfirm = false; // Close dialog
        },
        error: (err) => {
          console.log('Borrowing failed ', err);
          this.showConfirm = false;
        }
      });
    }
  }

  // Triggered by the @Output() 'cancelled'
  onCancel() {
    this.showConfirm = false;
    this.selectedBookId = null;
  }
}