import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { IssuedBookService } from '../../services/issued-book.service';
import { IssuedBook } from '../../models/issued-book.model';

@Component({
  selector: 'app-my-books',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './my-books.component.html',
  styleUrls: ['./my-books.component.css']
})
export class MyBooksComponent implements OnInit {
  issuedBooks: IssuedBook[] = [];
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private issuedBookService: IssuedBookService
  ) {}

  ngOnInit(): void {
    this.loadMyBooks();
  }

  loadMyBooks(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.loading = true;
      this.issuedBookService.getIssuedBooksByUser(currentUser.id).subscribe({
        next: (data) => {
          this.issuedBooks = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading books:', error);
          this.loading = false;
        }
      });
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'ISSUED': return 'badge-info';
      case 'RETURNED': return 'badge-success';
      case 'OVERDUE': return 'badge-danger';
      default: return 'badge-info';
    }
  }
}
