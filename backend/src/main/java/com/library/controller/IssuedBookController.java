package com.library.controller;

import com.library.dto.ApiResponse;
import com.library.dto.IssueBookRequest;
import com.library.dto.ReturnBookRequest;
import com.library.model.IssuedBook;
import com.library.service.IssuedBookService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/issued-books")
@CrossOrigin(origins = "http://localhost:4200")
public class IssuedBookController {
    
    @Autowired
    private IssuedBookService issuedBookService;
    
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<IssuedBook>> getAllIssuedBooks() {
        return ResponseEntity.ok(issuedBookService.getAllIssuedBooks());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<IssuedBook> getIssuedBookById(@PathVariable Long id) {
        return ResponseEntity.ok(issuedBookService.getIssuedBookById(id));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<IssuedBook>> getIssuedBooksByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(issuedBookService.getIssuedBooksByUser(userId));
    }
    
    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<IssuedBook>> getIssuedBooksByStatus(@PathVariable String status) {
        IssuedBook.Status bookStatus = IssuedBook.Status.valueOf(status.toUpperCase());
        return ResponseEntity.ok(issuedBookService.getIssuedBooksByStatus(bookStatus));
    }
    
    @GetMapping("/overdue")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<IssuedBook>> getOverdueBooks() {
        return ResponseEntity.ok(issuedBookService.getOverdueBooks());
    }
    
    @PostMapping("/issue")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> issueBook(@Valid @RequestBody IssueBookRequest request) {
        try {
            IssuedBook issuedBook = issuedBookService.issueBook(request);
            return ResponseEntity.ok(issuedBook);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    @PutMapping("/{id}/return")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> returnBook(@PathVariable Long id, @Valid @RequestBody ReturnBookRequest request) {
        try {
            IssuedBook issuedBook = issuedBookService.returnBook(id, request);
            return ResponseEntity.ok(issuedBook);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    @PostMapping("/update-overdue")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateOverdueStatus() {
        try {
            issuedBookService.updateOverdueStatus();
            return ResponseEntity.ok(new ApiResponse(true, "Overdue status updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    @GetMapping("/fine/total")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Double>> getTotalFineCollection() {
        Map<String, Double> response = new HashMap<>();
        response.put("totalFine", issuedBookService.getTotalFineCollection());
        return ResponseEntity.ok(response);
    }
}
