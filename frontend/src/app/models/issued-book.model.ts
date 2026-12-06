import { Book } from './book.model';
import { User } from './user.model';

export interface IssuedBook {
  id: number;
  book: Book;
  user: User;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'ISSUED' | 'RETURNED' | 'OVERDUE';
  fine: number;
  finePerDay: number;
  remarks?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IssueBookRequest {
  bookId: number;
  userId: number;
  issueDate: string;
  dueDate: string;
  remarks?: string;
}

export interface ReturnBookRequest {
  returnDate: string;
  remarks?: string;
}
