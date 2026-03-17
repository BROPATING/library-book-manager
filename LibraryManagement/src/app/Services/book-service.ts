import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Book } from '../Models/book-model';
import { Issue } from '../Models/issue-model';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  book: Book[] = [];
  issue: Issue[] = [];

  // BehaviorSubject initialized with an empty array
  bookSubject = new BehaviorSubject<any[]>([]);
  books$ = this.bookSubject.asObservable();

  issueSubject = new BehaviorSubject<any[]>([]);
  issue$ = this.issueSubject.asObservable();

  http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/books';
  private rootApiUrl = 'http://localhost:3001/api';

  /**
   * Use to get the books using tap as retieve the books once
   * Fetches all books and updates the BehaviorSubject
  */
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl).pipe(
      tap((b) => this.bookSubject.next([...b]))
    )
  }

  /**
   * To add the books
   * @param newBook The book data from your form
  */
  addBook(newBook: Partial<Book>): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, newBook).pipe(
      tap((addedBook) => {
        // Get the current list of books
        const currentBooks = this.bookSubject.value;
        // Update the stream with the new book included
        this.bookSubject.next([...currentBooks, addedBook]);
      })
    );
  }

  /**
  * To remove the books from list
  * @param delete Book The book data from your form
 */
  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        // Get the current list of books
        const currentBooks = this.bookSubject.value;
        // Update the stream with the new book included
        const updatedBooks = currentBooks.filter(b => b.id !== id);
        this.bookSubject.next(updatedBooks);
      })
    );
  }

  /**
   * Fetch the book datails
   * @param Retrive the book details 
   * @returns 
   */
  getDetails(id: string): Observable<Book> {
    return this.http.get<Book>(`http://localhost:3001/api/books/detailed/${id}`).pipe(
      tap(
        (book) => {
          this.bookSubject.next([book]);
        }
      )
    );
  }

  /**
   * Search the books
   * @param Search the books by name and id as well as category
   * @returns the filter card of list
   */
  searchBy(query: string): Observable<Book[]> {
    if (!query.trim()) {
      return this.getBooks();
    }
    const params = new HttpParams().set('q', query);

    return this.http.get<Book[]>(`http://localhost:3001/api/books/search`, { params }).pipe(
      tap(filtered => {
        this.bookSubject.next(filtered);
      })
    );
  }

  /**
   * Filter by category
   * @returns Sort by Category
   */
  getCategory(): Observable<string[]> {
    return this.http.get<string[]>(`${this.rootApiUrl}/"books/categories`);
  }
  getBooksByCategory(category: string): Observable<Book[]> {
    // If your API uses query params like /api/books?category=Fiction
    const params = new HttpParams().set('category', category);
    return this.http.get<Book[]>(`${this.rootApiUrl}/books`, { params }).pipe(
      tap(filtered => this.bookSubject.next(filtered))
    );
  }

  clearBooks() {
    this.bookSubject.next([]);
  }

  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // issueBook(bookId: number): Observable<any> {
  //   const url = `${this.rootApiUrl}/issues`;
  //   const body = {
  //     bookId: Number(bookId)
  //   };
  //   const headers = this.getAuthHeaders();
  //   return this.http.post(url, body, { headers });
  // }

  // loadMyIssuedBooks(): Observable<Issue[]> {
  //   const url = `${this.rootApiUrl}/issues`;
  //   return this.http.get<Issue[]>(url, { headers: this.getAuthHeaders() }).pipe(
  //     // REMOVE the map line that converts issues to books
  //     tap((issues) => {
  //       this.bookSubject.next(issues);
  //     })
  //   );
  // }

  /**
   * Librarian Stats
   */
  getLibrarianStats(): Observable<any> {
    return this.http.get(`${this.rootApiUrl}/stats/dashboard`, { headers: this.getAuthHeaders() });
  }

  getOverdueReport(): Observable<any> {
    return this.http.get<Issue[]>(`${this.rootApiUrl}/issues`, { headers: this.getAuthHeaders() }).pipe(
      map(issues => {
        const overdue = issues.filter(i => new Date(i.dueDate) < new Date() && i.status !== 'returned');
        return {
          overdueIssues: overdue,
          totalFines: overdue.reduce((sum, i) => sum + (i.fineAmount || 0), 0)
        };
      }),
      // ADD THIS TAP BLOCK:
      tap(res => {
        this.issueSubject.next(res.overdueIssues);
      })
    );
  }

  // /**
  //  * 
  //  * @param return book
  //  * @returns filtered model issues to status : "returned"
  //  */
  // returnBook(issueId: number): Observable<any> {
  //   return this.http.put(`${this.rootApiUrl}/issues/${issueId}/return`, {});
  // }

  // /**
  //  * @param renew the book
  //  */
  // renew(issueId: number): Observable<any> {
  //   return this.http.put<any>(`${this.rootApiUrl}/issues/${issueId}/renew`, { headers: this.getAuthHeaders() });
  // }

  // /**
  //  * @param penalty for the user as fine
  //  * Delay in the Due Date
  //  */
  // getFines(userId: number): Observable<any> {
  //   return this.http.get(`${this.rootApiUrl}/fines/user/${userId}`);
  // }

  /**
   * PUT: Full update of a book
   * @param id The book ID
   * @param updatedBook Full book object
   */
  updateBook(id: number, updatedBook: Book): Observable<Book> {
    return this.http.put<Book>(`${this.apiUrl}/${id}`, updatedBook);
  }

  /**
   * PATCH: Partial update of a book (e.g., just updating copies or title)
   * @param id The book ID
   * @param changes Partial book data
   */
  patchBook(id: number, changes: Partial<Book>): Observable<Book> {
    return this.http.patch<Book>(`${this.apiUrl}/${id}`, changes);
  }

}

