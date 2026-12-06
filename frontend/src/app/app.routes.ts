import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { BookListComponent } from './components/books/book-list/book-list.component';
import { BookFormComponent } from './components/books/book-form/book-form.component';
import { MemberListComponent } from './components/members/member-list/member-list.component';
import { IssueBookComponent } from './components/issued-books/issue-book/issue-book.component';
import { IssuedBooksListComponent } from './components/issued-books/issued-books-list/issued-books-list.component';
import { MyBooksComponent } from './components/my-books/my-books.component';
import { ReportsComponent } from './components/reports/reports.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'books', 
    component: BookListComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'books/new', 
    component: BookFormComponent,
    canActivate: [authGuard, adminGuard]
  },
  { 
    path: 'books/edit/:id', 
    component: BookFormComponent,
    canActivate: [authGuard, adminGuard]
  },
  { 
    path: 'members', 
    component: MemberListComponent,
    canActivate: [authGuard, adminGuard]
  },
  { 
    path: 'issue-book', 
    component: IssueBookComponent,
    canActivate: [authGuard, adminGuard]
  },
  { 
    path: 'issued-books', 
    component: IssuedBooksListComponent,
    canActivate: [authGuard, adminGuard]
  },
  { 
    path: 'my-books', 
    component: MyBooksComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'reports', 
    component: ReportsComponent,
    canActivate: [authGuard, adminGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];
