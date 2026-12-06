import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { IssuedBookService } from '../../services/issued-book.service';
import { IssuedBook } from '../../models/issued-book.model';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  issuedBooks: IssuedBook[] = [];
  overdueBooks: IssuedBook[] = [];
  totalFineCollection: number = 0;
  loading: boolean = false;

  constructor(private issuedBookService: IssuedBookService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.loading = true;

    // Load issued books
    this.issuedBookService.getIssuedBooksByStatus('ISSUED').subscribe({
      next: (data) => {
        this.issuedBooks = data;
      }
    });

    // Load overdue books
    this.issuedBookService.getOverdueBooks().subscribe({
      next: (data) => {
        this.overdueBooks = data;
      }
    });

    // Load fine collection
    this.issuedBookService.getTotalFineCollection().subscribe({
      next: (data) => {
        this.totalFineCollection = data.totalFine;
        this.loading = false;
      }
    });
  }

  calculateDaysOverdue(dueDate: string): number {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - due.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'ISSUED': return 'badge-info';
      case 'RETURNED': return 'badge-success';
      case 'OVERDUE': return 'badge-danger';
      default: return 'badge-info';
    }
  }

  printReport(reportType: string): void {
    window.print();
  }
}
