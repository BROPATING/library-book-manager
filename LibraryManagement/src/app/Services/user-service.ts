import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../Models/user-model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseUrl = 'http://localhost:3001/api/users';
  private http = inject(HttpClient);

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl);
  }

  toggleUserStatus(user: User): Observable<any> {
    const newStatus = !user.isActive;

    return this.http.put(`${this.baseUrl}/${user.id}`, {
      isActive: newStatus
    });
  }

  activateUser(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, { isActive: true });
  }

  deactivateUser(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, { isActive: false });
  }
}
