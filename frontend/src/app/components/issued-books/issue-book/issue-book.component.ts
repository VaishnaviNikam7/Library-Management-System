import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { IssuedBookService } from '../../../services/issued-book.service';
import { BookService } from '../../../services/book.service';
import { UserService } from '../../../services/user.service';
import { IssueBookRequest } from '../../../models/issued-book.model';
import { Book } from '../../../models/book.model';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-issue-book',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './issue-book.component.html',
  styleUrls: ['./issue-book.component.css']
})
export class IssueBookComponent implements OnInit {
  issueRequest: IssueBookRequest = {
    bookId: 0,
    userId: 0,
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    remarks: ''
  };
  books: Book[] = [];
  students: User[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private issuedBookService: IssuedBookService,
    private bookService: BookService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
    // Set default due date to 14 days from now
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    this.issueRequest.dueDate = dueDate.toISOString().split('T')[0];
  }

  loadData(): void {
    this.bookService.getAvailableBooks().subscribe({
      next: (data) => this.books = data
    });

    this.userService.getStudents().subscribe({
      next: (data) => this.students = data.filter(s => s.active)
    });
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.issuedBookService.issueBook(this.issueRequest).subscribe({
      next: () => {
        this.loading = false;
        alert('Book issued successfully');
        this.router.navigate(['/issued-books']);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error.message || 'Error issuing book';
      }
    });
  }

  validateForm(): boolean {
    if (!this.issueRequest.bookId || !this.issueRequest.userId) {
      this.errorMessage = 'Please select both book and student';
      return false;
    }

    if (!this.issueRequest.issueDate || !this.issueRequest.dueDate) {
      this.errorMessage = 'Please select both issue and due dates';
      return false;
    }

    if (new Date(this.issueRequest.dueDate) <= new Date(this.issueRequest.issueDate)) {
      this.errorMessage = 'Due date must be after issue date';
      return false;
    }

    return true;
  }
}
