import { Component, EventEmitter, inject, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
/**
 * @component Register
 * @description Provides user registration functionality. This component captures 
 * user details, communicates with the AuthService to create a new account, 
 * and handles post-registration navigation.
 */
@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);
  @Output() finished = new EventEmitter<void>();

  // Initial model matching your API requirements
  registerData = {
    username: '',
    password: '',
    email: '',
    fullName: '',
    phone: '',
    address: ''
  };
/** * @property registerData 
   * @description Data model for the registration form, adhering to the backend User schema.
   */
  onRegister(form: any) {
    if (form.valid) {
      this.authService.register(this.registerData).subscribe({
        next: (res) => {
          console.log(`Registered Sucessfully ${JSON.stringify(this.registerData)}`);
          this.finished.emit();
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Registration failed', err);
          alert(err.error?.message || 'Registration failed. Try a different username.');
        }
      });
    }
  }
}
