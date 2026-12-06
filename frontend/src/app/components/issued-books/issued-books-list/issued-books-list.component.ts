import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { IssuedBookService } from '../../../services/issued-book.service';
import { IssuedBook, ReturnBookRequest } from '../../../models/issued-book.model';

@Component({
  selector: 'app-issued-books-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './issued-books-list.component.html',
  styleUrls: ['./issued-books-list.component.css']
})
export class IssuedBooksListComponent implements OnInit {
  issuedBooks: IssuedBook[] = [];
  filteredBooks: IssuedBook[] = [];
  filterStatus: string = 'all';
  loading: boolean = false;

  constructor(private issuedBookService: IssuedBookService) {}

  ngOnInit(): void {
    this.loadIssuedBooks();
  }

  loadIssuedBooks(): void {
    this.loading = true;
    this.issuedBookService.getAllIssuedBooks().subscribe({
      next: (data) => {
        this.issuedBooks = data;
        this.applyFilter();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading issued books:', error);
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    if (this.filterStatus === 'all') {
      this.filteredBooks = this.issuedBooks;
    } else {
      this.filteredBooks = this.issuedBooks.filter(
        book => book.status.toLowerCase() === this.filterStatus.toLowerCase()
      );
    }
  }

  returnBook(issuedBook: IssuedBook): void {
    if (confirm('Confirm returning this book?')) {
      const returnRequest: ReturnBookRequest = {
        returnDate: new Date().toISOString().split('T')[0]
      };

      this.issuedBookService.returnBook(issuedBook.id, returnRequest).subscribe({
        next: () => {
          alert('Book returned successfully');
          this.loadIssuedBooks();
        },
        error: (error) => {
          alert('Error returning book: ' + error.error.message);
        }
      });
    }
  }

  updateOverdueStatus(): void {
    this.issuedBookService.updateOverdueStatus().subscribe({
      next: () => {
        alert('Overdue status updated');
        this.loadIssuedBooks();
      },
      error: (error) => {
        alert('Error updating overdue status');
      }
    });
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
