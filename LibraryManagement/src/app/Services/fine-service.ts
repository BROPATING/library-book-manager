import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FineService {

  http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api';
  payFine(issueId: number): Observable<any> {
    // The endpoint is /api/fines/{id}/pay
    return this.http.post<any>(`${this.apiUrl}/fines/${issueId.toString()}/pay`, {});
  }
  getFines(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/fines/user/${userId}`);
  }
}
