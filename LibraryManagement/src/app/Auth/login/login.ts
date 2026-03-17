import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { AuthService } from '../../Services/auth-service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
/**
 * @component Login
 * @description Handles user authentication. Provides a form-driven interface 
 * for users to enter credentials and routes them to their respective 
 * dashboards based on their system roles.
 */
@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);
  error : boolean = false;
  userName: string = '';
  password: string = '';

  private cdr = inject(ChangeDetectorRef);

  //you can pass as an object too
  // userObj{}
  /**
   * Processes the login form submission.
   * Validates the form, authenticates via AuthService, and manages role-based redirection.
   * * @param {NgForm} form - The template-driven form instance.
   * @returns {void}
   */
  login(form: NgForm) {
    if (form.valid) {
      console.log("Logging...");
      // Call the AuthService login method with username and password
      this.authService.login({ username: this.userName, password: this.password }).subscribe({
        next: (response) => {
          // Ensure response contains a valid user object
          const user = response.user;
          if (user) {
            // Use setTimeout to delay navigation after the behavior subject has updated
            setTimeout(() => {
              if (user.role === 'user') {
                this.router.navigate(['user/books']);  // User route
              } else if (user.role === 'librarian') {
                this.router.navigate(['/librarian/dashboard']);  // Admin route
              }
            }, 100); // Short delay to ensure proper change detection
          }
          console.log("Login successfully");
          this.error = false;
          this.cdr.detectChanges();
          
        },
        error: (err) => {
          this.error = true;
          console.error('Login failed:', err);
          this.cdr.detectChanges();
        }
      });
    } else {
      // If form is invalid, mark all fields as touched
      form.control.markAllAsTouched();
    }
  }
}
