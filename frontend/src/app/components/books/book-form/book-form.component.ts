import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css']
})
export class BookFormComponent implements OnInit {
  book: Partial<Book> = {
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalQuantity: 0,
    availableQuantity: 0,
    description: '',
    publisher: '',
    publicationYear: undefined
  };
  isEditMode: boolean = false;
  bookId: number | null = null;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.bookId = parseInt(id);
      this.loadBook();
    }
  }

  loadBook(): void {
    if (this.bookId) {
      this.bookService.getBookById(this.bookId).subscribe({
        next: (data) => {
          this.book = data;
        },
        error: (error) => {
          this.errorMessage = 'Error loading book';
          console.error('Error:', error);
        }
      });
    }
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    if (this.isEditMode && this.bookId) {
      this.bookService.updateBook(this.bookId, this.book as Book).subscribe({
        next: () => {
          this.loading = false;
          alert('Book updated successfully');
          this.router.navigate(['/books']);
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.error.message || 'Error updating book';
        }
      });
    } else {
      this.bookService.createBook(this.book as Book).subscribe({
        next: () => {
          this.loading = false;
          alert('Book added successfully');
          this.router.navigate(['/books']);
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.error.message || 'Error adding book';
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.book.title || !this.book.author || !this.book.isbn || !this.book.category) {
      this.errorMessage = 'Please fill in all required fields';
      return false;
    }

    if (this.book.totalQuantity! < 0 || this.book.availableQuantity! < 0) {
      this.errorMessage = 'Quantities cannot be negative';
      return false;
    }

    if (this.book.availableQuantity! > this.book.totalQuantity!) {
      this.errorMessage = 'Available quantity cannot exceed total quantity';
      return false;
    }

    return true;
  }
}
