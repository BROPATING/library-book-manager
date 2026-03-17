import { Component, ElementRef, inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { BookService } from '../../Services/book-service';
import { Router } from '@angular/router';
import { Book } from '../../Models/book-model';
import { BookList } from "../manage-books/book-list/book-list";
import { AsyncPipe, CommonModule, CurrencyPipe } from '@angular/common';
import { Issue } from '../../Models/issue-model';
import { User } from '../../Models/user-model';
import { map, Observable } from 'rxjs';
import { Highlight } from "../../Shared/Directives/highlight";
import { AuthService } from '../../Services/auth-service';
import { Register } from '../../Auth/register/register';
import { BookForm } from '../manage-books/book-form/book-form';
import { ConfirmDialog } from '../../Shared/OtherComponent/confirm-dialog/confirm-dialog';
import { LoadingSpinner } from "../../Shared/OtherComponent/loading-spinner/loading-spinner";
import { IssueService } from '../../Services/issue-service';
/**
 * @component Dashboard
 * @description The primary administrative landing page for Librarians. 
 * Orchestrates high-level system statistics (stats) and manages the active book 
 * issuance records with integrated Return and Renewal workflows.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BookList, CommonModule, AsyncPipe, Highlight, ConfirmDialog, LoadingSpinner],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private issService = inject(IssueService);
  bookService = inject(BookService);
  private authServive = inject(AuthService);
  private router = inject(Router);

  private renderer = inject(Renderer2);
  loading = false;

  // Dialog state
  showConfirm = false;
  confirmMessage = '';
  pendingIssueId: number | null = null;
  confirmAction: 'return' | 'renew' | null = null;

  issueModel: Issue[] = [];

  stats: any = null;
  issue$!: Observable<Issue[]>;

  ngOnInit(): void {
    this.issue$ = this.issService.loadMyIssuedBooks();
    this.refreshDashboard();
  }

  refreshDashboard() {
    this.loading = true;
    // 1. Refresh Stats
    this.bookService.getLibrarianStats().subscribe({
      next: (res) => {
        this.stats = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Dashboard Stats Error:', err);
        this.loading = false;
      }
    });

    this.issue$ = this.issService.loadMyIssuedBooks();
  }

  // handleReturn(issueId: number) {
  //   if (confirm('Confirm return for this issue?')) {
  //     this.bookService.returnBook(issueId).subscribe({
  //       next: () => {
  //         // alert('Book returned successfully');
  //         console.log("Book Return Successfully");
  //         this.refreshDashboard(); // Refresh both stats and table
  //       },
  //       error: (err) => console.error('Return failed', err)
  //     });
  //   }
  // }

  handleViewUser(userId: number) {
    console.log('Navigating to user profile for ID:', userId);
    this.router.navigate(['/user/users', userId]);
  }

  navigateTo(str: string) {
    switch (str) {
      case 'user':
        this.router.navigate(['/librarian/userManagement']);
        break;
      case 'books':
        this.router.navigate(['/user/books']);
        break;
      case 'fines':
        this.router.navigate(['/librarian/fines']);
        break;
    }
  }

  // handleRenew(issueId: number) {
  //   // Use your confirm-dialog logic here if preferred over standard confirm
  //   this.bookService.renew(issueId).subscribe({
  //     next: () => {
  //       console.log("Book Renewed Successfully");
  //       // Re-assigning the observable triggers the async pipe to refresh the table
  //       this.issue$ = this.bookService.loadMyIssuedBooks();
  //       this.refreshDashboard();
  //     },
  //     error: (err) => {
  //       console.error('Renew failed', err);
  //       alert(err.error?.message || 'Renewal failed. Check limits.');
  //     }
  //   });
  // }

  // Diaglogue
  // Triggered by (returnBook) event
  handleReturn(issueId: number) {
    this.pendingIssueId = issueId;
    this.confirmAction = 'return';
    this.confirmMessage = 'Are you sure you want to return this book?';
    this.showConfirm = true;
  }

  // Triggered by (renewBook) event
  handleRenew(issueId: number) {
    this.pendingIssueId = issueId;
    this.confirmAction = 'renew';
    this.confirmMessage = 'Extend this loan by 14 days?';
    this.showConfirm = true;
  }

  // Called when ConfirmDialog emits (confirmed)
  onDialogConfirm() {
    if (!this.pendingIssueId) return;

    if (this.confirmAction === 'return') {
      this.issService.returnBook(this.pendingIssueId).subscribe({
        next: () => this.finalizeAction('Book Returned Successfully'),
        error: (err) => console.error(err)
      });
    } else if (this.confirmAction === 'renew') {
      this.issService.renew(this.pendingIssueId).subscribe({
        next: () => this.finalizeAction('Book Renewed Successfully'),
        error: (err) => alert(err.error?.message || 'Renew failed')
      });
    }
  }

  // Helper to cleanup and refresh
  private finalizeAction(msg: string) {
    console.log(msg);
    this.closeDialog();
    this.refreshDashboard();
  }

  closeDialog() {
    this.showConfirm = false;
    this.pendingIssueId = null;
    this.confirmAction = null;
  }
}
