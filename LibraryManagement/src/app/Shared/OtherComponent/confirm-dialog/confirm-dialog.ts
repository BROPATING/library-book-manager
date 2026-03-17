import { Component, EventEmitter, Input, Output } from '@angular/core';
/**
 * @component ConfirmDialog
 * @description A generic, reusable modal dialog used to intercept critical user 
 * actions. It prevents immediate execution of functions until the user 
 * explicitly confirms or cancels the intent via the UI.
 */
@Component({
  selector: 'app-confirm-dialog',
  imports: [],
  standalone: true,
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.css',
})
export class ConfirmDialog {
  @Input() message: string = 'Are you sure you want to proceed?';
  
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
