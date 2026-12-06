package com.library.service;

import com.library.dto.IssueBookRequest;
import com.library.dto.ReturnBookRequest;
import com.library.model.Book;
import com.library.model.IssuedBook;
import com.library.model.User;
import com.library.repository.IssuedBookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class IssuedBookService {
    
    @Autowired
    private IssuedBookRepository issuedBookRepository;
    
    @Autowired
    private BookService bookService;
    
    @Autowired
    private UserService userService;
    
    public List<IssuedBook> getAllIssuedBooks() {
        return issuedBookRepository.findAll();
    }
    
    public IssuedBook getIssuedBookById(Long id) {
        return issuedBookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issued book not found with id: " + id));
    }
    
    public List<IssuedBook> getIssuedBooksByUser(Long userId) {
        return issuedBookRepository.findByUserId(userId);
    }
    
    public List<IssuedBook> getIssuedBooksByStatus(IssuedBook.Status status) {
        return issuedBookRepository.findByStatus(status);
    }
    
    public List<IssuedBook> getOverdueBooks() {
        return issuedBookRepository.findOverdueBooks();
    }
    
    @Transactional
    public IssuedBook issueBook(IssueBookRequest request) {
        Book book = bookService.getBookById(request.getBookId());
        User user = userService.getUserById(request.getUserId());
        
        if (book.getAvailableQuantity() <= 0) {
            throw new RuntimeException("Book is not available for issue");
        }
        
        // Decrease available quantity
        book.setAvailableQuantity(book.getAvailableQuantity() - 1);
        bookService.updateBook(book.getId(), book);
        
        // Create issued book record
        IssuedBook issuedBook = new IssuedBook();
        issuedBook.setBook(book);
        issuedBook.setUser(user);
        issuedBook.setIssueDate(request.getIssueDate());
        issuedBook.setDueDate(request.getDueDate());
        issuedBook.setStatus(IssuedBook.Status.ISSUED);
        issuedBook.setRemarks(request.getRemarks());
        
        return issuedBookRepository.save(issuedBook);
    }
    
    @Transactional
    public IssuedBook returnBook(Long issuedBookId, ReturnBookRequest request) {
        IssuedBook issuedBook = getIssuedBookById(issuedBookId);
        
        if (issuedBook.getStatus() == IssuedBook.Status.RETURNED) {
            throw new RuntimeException("Book has already been returned");
        }
        
        // Set return date and status
        issuedBook.setReturnDate(request.getReturnDate());
        issuedBook.setStatus(IssuedBook.Status.RETURNED);
        issuedBook.setRemarks(request.getRemarks());
        
        // Calculate fine if returned late
        issuedBook.calculateFine();
        
        // Increase available quantity
        Book book = issuedBook.getBook();
        book.setAvailableQuantity(book.getAvailableQuantity() + 1);
        bookService.updateBook(book.getId(), book);
        
        return issuedBookRepository.save(issuedBook);
    }
    
    public void updateOverdueStatus() {
        List<IssuedBook> issuedBooks = issuedBookRepository.findByStatus(IssuedBook.Status.ISSUED);
        
        for (IssuedBook issuedBook : issuedBooks) {
            if (LocalDate.now().isAfter(issuedBook.getDueDate())) {
                issuedBook.setStatus(IssuedBook.Status.OVERDUE);
                issuedBook.calculateFine();
                issuedBookRepository.save(issuedBook);
            }
        }
    }
    
    public Double getTotalFineCollection() {
        Double total = issuedBookRepository.getTotalFineCollection();
        return total != null ? total : 0.0;
    }
}
