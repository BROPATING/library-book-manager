import { Component, Input } from '@angular/core';
/**
 * @component LoadingSpinner
 * @description A reusable UI utility used to provide visual feedback during 
 * asynchronous operations (e.g., API requests, data processing).
 * It conditionally displays an animated spinner to inform the user that 
 * the application is currently busy.
 */
@Component({
  selector: 'app-loading-spinner',
  imports: [],
  templateUrl: './loading-spinner.html',
  styleUrl: './loading-spinner.css',
})
export class LoadingSpinner {
  @Input() isLoading: boolean = false;
}
