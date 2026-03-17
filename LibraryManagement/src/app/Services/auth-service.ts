import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

interface User {
  userName: string;
  role: 'user' | 'admin';
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:3001/api/auth';  // Backend API URL
  http = inject(HttpClient);
  userSubject = new BehaviorSubject<User | null>(this.getUserFromLocalStorage());
  crrUser$ = this.userSubject.asObservable();

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<{ token: string; user: { username: string, role: 'user' | 'admin' } }>(
      `${this.baseUrl}/login`, credentials
    ).pipe(
      tap(response => {
        if (response && response.user) {
          // Save token and user info to localStorage
          localStorage.setItem('token', response.token);
          localStorage.setItem('role', response.user.role);  // Save role to localStorage
          localStorage.setItem('username', response.user.username);

          const user: User = { userName: response.user.username, role: response.user.role };

          // Update BehaviorSubject
          this.userSubject.next(user);

          // Log the user info to check it's stored correctly
          console.log('User info stored in localStorage:', localStorage.getItem('role'));
        }
      })
    );
  }


  // Logout method (clears session)
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    this.userSubject.next(null);
  }

  // Check if the user is logged in (based on token)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Check if the current user is an admin
  isLibrarian(): boolean {
    return this.getUserFromLocalStorage()?.role === 'admin';
  }

  // Helper method to get user data from localStorage
  private getUserFromLocalStorage(): User | null {
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');

    // Explicitly check for strings and ensure they aren't "undefined" or "null" strings
    if (username && role) {
      return {
        userName: username,
        role: role as 'user' | 'admin'
      };
    }
    return null;
  }

  // FIXED: Simply return the object from our helper
  getUser(): User | null {
    return this.getUserFromLocalStorage();
  }

  register(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, userData);
  }
}
