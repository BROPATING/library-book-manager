import { Component, ElementRef, inject, Renderer2, ViewChild } from '@angular/core';
import { Register } from '../../Auth/register/register';
import { Router } from '@angular/router';
import { UserService } from '../../Services/user-service';
import { User } from '../../Models/user-model';
import { BehaviorSubject, Observable, switchMap, tap } from 'rxjs';
import { AsyncPipe, CommonModule, UpperCasePipe } from '@angular/common';
import { LoadingSpinner } from "../../Shared/OtherComponent/loading-spinner/loading-spinner";
/**
 * @component UserManagement
 * @description Central administrative hub for managing user accounts. 
 * Features include reactive user listing, account status toggling (Activate/Suspend), 
 * and a modal-driven registration workflow.
 */
@Component({
  selector: 'app-user-management',
  imports: [Register, AsyncPipe, UpperCasePipe, CommonModule, LoadingSpinner],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
})
export class UserManagement {
  private userService = inject(UserService);
  private router = inject(Router);
  private renderer = inject(Renderer2);

  @ViewChild('mainContainer') mainContainer!: ElementRef;
  @ViewChild('modalOverlay') modalOverlay!: ElementRef;

  private refreshTrigger$ = new BehaviorSubject<void>(undefined);
  showConfirmDialog = false;
  confirmMessage = '';
  pendingUser: User | null = null;


  // users$!: Observable<User[]>;
  // Map the trigger to the actual data fetch
  users$ = this.refreshTrigger$.pipe(
    tap(() => this.loading = true),
    switchMap(() => this.userService.getAllUsers()),
    tap(() => this.loading = false)
  );
  loading = true;

  /**
   * Lifecycle hook to initialize the user directory load.
   */
  ngOnInit(): void {
    this.refreshUsers();
  }

  /**
   * Signals the users$ observable to fetch fresh data from the server.
   * @returns {void}
   */
  refreshUsers() {
    this.refreshTrigger$.next();
  }

  // toggleStatus(user: User) {
  //   const action = user.isActive ? 'deactivate' : 'activate';
  //   if (confirm(`Are you sure you want to ${action} ${user.username}?`)) {
  //     this.userService.toggleUserStatus(user).subscribe({
  //       next: () => {
  //         console.log(`User ${action}d successfully`);
  //         this.refreshUsers(); // Refresh the list to show new status
  //       },
  //       error: (err) => console.error('Status update failed', err)
  //     });
  //   }
  // }
  // 

  // toggleStatus(user: User) {
  //   this.pendingUser = user;
  //   const action = user.isActive ? 'DEACTIVATE' : 'ACTIVATE';
  //   this.confirmMessage = `Are you sure you want to ${action} the account for ${user.fullName}?`;

  //   this.renderer.addClass(this.mainContainer.nativeElement, 'blurred-bg');
  //   this.showConfirmDialog = true;
  // }
  toggleStatus(user: User) {
    // Capture the user to be acted upon
    this.pendingUser = user;

    // Set the message
    const action = user.isActive ? 'DEACTIVATE' : 'ACTIVATE';
    this.confirmMessage = `Are you sure you want to ${action} the account for ${user.fullName}?`;

    // Apply visual effects and show your CUSTOM dialog
    this.renderer.addClass(this.mainContainer.nativeElement, 'blurred-bg');
    this.showConfirmDialog = true;

    // IMPORTANT: There should be NO 'confirm()' function call here!
  }

  onConfirmAction() {
    if (this.pendingUser) {
      this.loading = true;
      this.userService.toggleUserStatus(this.pendingUser).subscribe({
        next: () => {
          this.refreshUsers();
          this.closeConfirmDialog();
        },
        error: (err) => {
          console.error("Error: ", err);
          this.loading = false;
        }
      });
    }
  }

  closeConfirmDialog() {
    this.showConfirmDialog = false;
    this.pendingUser = null;
    this.renderer.removeClass(this.mainContainer.nativeElement, 'blurred-bg');
  }

  viewProfile(userId: number) {
    this.router.navigate(['/user/users', userId]);
  }

  // Modal Logic
  addUser() {
    this.renderer.removeClass(this.modalOverlay.nativeElement, 'hidden');
    this.renderer.addClass(this.mainContainer.nativeElement, 'blurred-bg');
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
  }

  closeModal() {
    this.renderer.addClass(this.modalOverlay.nativeElement, 'hidden');
    this.renderer.removeClass(this.mainContainer.nativeElement, 'blurred-bg');
    this.renderer.removeStyle(document.body, 'overflow');
    this.refreshUsers();
  }
}
