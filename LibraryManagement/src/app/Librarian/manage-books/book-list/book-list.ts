import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Issue } from '../../../Models/issue-model';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ColorPipePipe } from '../../../Shared/Pipes/color-pipe-pipe';
import { TruncatePipe } from '../../../Shared/Pipes/truncate-pipe';
import { DaysUntilPipe } from '../../../Shared/Pipes/days-until-pipe';
import { OverDuePipe } from '../../../Shared/Pipes/over-due-pipe';
/**
 * @component BookList (Row Component)
 * @description Represents a single row within the librarian's issue tracking table. 
 * This is a presentational component that displays issue metadata and delegates 
 * actions (viewing users, returning, or renewing books) back to the parent dashboard.
 * * Note: Uses an attribute selector `[app-book-list]` to be used directly on `<tr>` elements.
 */
@Component({
  selector: '[app-book-list]',
  imports: [CommonModule, ColorPipePipe, CurrencyPipe, TruncatePipe, DaysUntilPipe, OverDuePipe],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  @Input({ required: true }) issue!: Issue;

  // Emit events back to the parent dashboard
  @Output() viewUser = new EventEmitter<number>();
  @Output() returnBook = new EventEmitter<number>();
  @Output() renewBook = new EventEmitter<number>();

  onViewUser() {
    this.viewUser.emit(this.issue.userId);
  }
  onReturn() {
    this.returnBook.emit(this.issue.id);
  }
  onRenew(){
    this.renewBook.emit(this.issue.id);
  }
}
