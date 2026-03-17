import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Issue } from '../Models/issue-model';

@Injectable({
  providedIn: 'root',
})
export class IssueService {
  http = inject(HttpClient);
  private rootApiUrl = 'http://localhost:3001/api';
  bookSubject = new BehaviorSubject<any[]>([]);
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
  issueBook(bookId: number): Observable<any> {
    const url = `${this.rootApiUrl}/issues`;
    const body = {
      bookId: Number(bookId)
    };
    const headers = this.getAuthHeaders();
    return this.http.post(url, body, { headers });
  }

  loadMyIssuedBooks(): Observable<Issue[]> {
    const url = `${this.rootApiUrl}/issues`;
    return this.http.get<Issue[]>(url, { headers: this.getAuthHeaders() }).pipe(
      // REMOVE the map line that converts issues to books
      tap((issues) => {
        this.bookSubject.next(issues);
      })
    );
  }
  /**
   * 
   * @param return book
   * @returns filtered model issues to status : "returned"
   */
  returnBook(issueId: number): Observable<any> {
    return this.http.put(`${this.rootApiUrl}/issues/${issueId}/return`, {});
  }

  /**
   * @param renew the book
   */
  renew(issueId: number): Observable<any> {
    return this.http.put<any>(`${this.rootApiUrl}/issues/${issueId}/renew`, { headers: this.getAuthHeaders() });
  }
}
