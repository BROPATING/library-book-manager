import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { BookService } from '../../Services/book-service';
import { BehaviorSubject, delay, map, Observable, shareReplay, switchMap, tap } from 'rxjs';
import { Book } from '../../Models/book-model';
import { BookCard } from "../book-card/book-card";
import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Issue } from '../../Models/issue-model';
import { OverDuePipe } from '../../Shared/Pipes/over-due-pipe';
import { DaysUntilPipe } from '../../Shared/Pipes/days-until-pipe';
import { TruncatePipe } from '../../Shared/Pipes/truncate-pipe';
import { LoadingSpinner } from "../../Shared/OtherComponent/loading-spinner/loading-spinner";
import { ConfirmDialog } from "../../Shared/OtherComponent/confirm-dialog/confirm-dialog";
import { Highlight } from "../../Shared/Directives/highlight";
import { FineService } from '../../Services/fine-service';
import { IssueService } from '../../Services/issue-service';
/**
 * @component BookCart
 * @description Manages the user's personal library collection. 
 * Handles the display of issued books, calculation of total fines, 
 * and orchestration of return, renewal, and fine payment workflows.
 */
@Component({
  selector: 'app-book-cart',
  imports: [AsyncPipe, RouterLink, DatePipe, CurrencyPipe, OverDuePipe, DaysUntilPipe, TruncatePipe, LoadingSpinner, ConfirmDialog, Highlight],
  templateUrl: './book-cart.html',
  styleUrl: './book-cart.css',
})
export class BookCart implements OnInit {
  bookService = inject(BookService);
  issServerice = inject(IssueService);
  issueBook$!: Observable<Issue[]>;
  fineServe = inject(FineService);

  private cdr = inject(ChangeDetectorRef);
  // State Management
  totalFineAmount: number = 0;
  isLoading = true;
  showConfirm = false;
  confirmMessage = '';
  pendingIssueId: number | null = null;
  confirmAction: 'return' | 'renew' | 'pay' | null = null;

  private refreshTrigger$ = new BehaviorSubject<void>(undefined);

  /**
   * Initializes the component and sets up the reactive pipeline for fetching issued books.
   * Calculates total fines upon successful data retrieval.
   */
  ngOnInit(): void {
    // this.refreshCart();
    this.issueBook$ = this.refreshTrigger$.pipe(
      delay(0),
      tap(() => this.isLoading = true),
      switchMap(() => this.issServerice.loadMyIssuedBooks()),
      tap({
        next: (issues: Issue[]) => {
          this.totalFineAmount = issues.reduce((acc, issue) => acc + (issue.fineAmount || 0), 0);
          this.isLoading = false;
        },
        error: () => this.isLoading = false
      }),
      shareReplay(1) // Keeps the data cached for the async pipe
    );
  }

  // refreshCart() {
  //   this.isLoading = true;
  //   this.issueBook$ = this.bookService.loadMyIssuedBooks().pipe(
  //     tap({
  //       next: (issues: Issue[]) => {
  //         this.totalFineAmount = issues.reduce((acc, issue) => acc + (issue.fine || 0), 0);
  //         this.isLoading = false;
  //       },
  //       error: () => this.isLoading = false
  //     })
  //   );
  // }

  /**
   * Manually triggers a reload of the issued books data.
   * @returns {void}
   */
  refreshCart() {
    this.isLoading = true;
    this.cdr.detectChanges();
    // 3. Just push a new value to trigger the switchMap above
    this.refreshTrigger$.next();
  }

  /**
   * Prepares the return workflow for a specific book.
   * @param {number} id - The unique identifier of the issue record.
   */
  // --- Trigger Dialogs ---
  onReturn(id: number) {
    this.pendingIssueId = id;
    this.confirmAction = 'return';
    this.confirmMessage = 'Are you ready to return this book?';
    this.showConfirm = true;
  }

  /**
   * Prepares the renewal workflow for a specific book.
   * @param {number} id - The unique identifier of the issue record.
   */
  renewBook(id: number) {
    this.pendingIssueId = id;
    this.confirmAction = 'renew';
    this.confirmMessage = 'Do you want to extend this book for another 14 days?';
    this.showConfirm = true;
  }

  onPay(id: number) {
    this.pendingIssueId = id;
    this.confirmAction = 'pay';
    this.confirmMessage = 'Do you want to clear the outstanding fine for this book?';
    this.showConfirm = true;
  }

  // --- Handle Actual Actions ---
  /**
   * Orchestrates the confirmed action by mapping the UI intent to the corresponding service call.
   * Refreshes the cart upon successful server-side update.
   * @returns {void}
   */
  onDialogConfirm() {
    if (!this.pendingIssueId || !this.confirmAction) return;

    this.showConfirm = false;
    this.isLoading = true;

    // Map the action to the correct service call
    let action$: Observable<any>;

    switch (this.confirmAction) {
      case 'return':
        action$ = this.issServerice.returnBook(this.pendingIssueId);
        break;
      case 'renew':
        action$ = this.issServerice.renew(this.pendingIssueId);
        break;
      case 'pay':
        // Assuming your bookService has a payFine method
        action$ = this.fineServe.payFine(this.pendingIssueId);
        break;
      default:
        this.isLoading = false;
        return;
    }

    action$.subscribe({
      next: () => {
        console.log(`${this.confirmAction} successful`);
        this.refreshCart(); // Refresh to update fine badges and UI
      },
      error: (err) => {
        alert(err.error?.message || 'Action failed');
        this.isLoading = false;
      }
    });
  }
  closeDialog() {
    this.showConfirm = false;
    this.pendingIssueId = null;
    this.confirmAction = null;
  }
}
