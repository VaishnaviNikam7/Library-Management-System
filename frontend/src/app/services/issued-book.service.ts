import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IssuedBook, IssueBookRequest, ReturnBookRequest } from '../models/issued-book.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class IssuedBookService {
  private apiUrl = `${environment.apiUrl}/issued-books`;

  constructor(private http: HttpClient) {}

  getAllIssuedBooks(): Observable<IssuedBook[]> {
    return this.http.get<IssuedBook[]>(this.apiUrl);
  }

  getIssuedBookById(id: number): Observable<IssuedBook> {
    return this.http.get<IssuedBook>(`${this.apiUrl}/${id}`);
  }

  getIssuedBooksByUser(userId: number): Observable<IssuedBook[]> {
    return this.http.get<IssuedBook[]>(`${this.apiUrl}/user/${userId}`);
  }

  getIssuedBooksByStatus(status: string): Observable<IssuedBook[]> {
    return this.http.get<IssuedBook[]>(`${this.apiUrl}/status/${status}`);
  }

  getOverdueBooks(): Observable<IssuedBook[]> {
    return this.http.get<IssuedBook[]>(`${this.apiUrl}/overdue`);
  }

  issueBook(request: IssueBookRequest): Observable<IssuedBook> {
    return this.http.post<IssuedBook>(`${this.apiUrl}/issue`, request);
  }

  returnBook(id: number, request: ReturnBookRequest): Observable<IssuedBook> {
    return this.http.put<IssuedBook>(`${this.apiUrl}/${id}/return`, request);
  }

  updateOverdueStatus(): Observable<any> {
    return this.http.post(`${this.apiUrl}/update-overdue`, {});
  }

  getTotalFineCollection(): Observable<{ totalFine: number }> {
    return this.http.get<{ totalFine: number }>(`${this.apiUrl}/fine/total`);
  }
}
