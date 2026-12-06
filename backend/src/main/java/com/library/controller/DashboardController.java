package com.library.controller;

import com.library.model.IssuedBook;
import com.library.service.BookService;
import com.library.service.IssuedBookService;
import com.library.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {
    
    @Autowired
    private BookService bookService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private IssuedBookService issuedBookService;
    
    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalBooks", bookService.getAllBooks().size());
        stats.put("availableBooks", bookService.getAvailableBooks().size());
        stats.put("totalMembers", userService.getAllUsers().size());
        stats.put("activeMembers", userService.getActiveUsers().size());
        stats.put("issuedBooks", issuedBookService.getIssuedBooksByStatus(IssuedBook.Status.ISSUED).size());
        stats.put("overdueBooks", issuedBookService.getOverdueBooks().size());
        stats.put("totalFineCollection", issuedBookService.getTotalFineCollection());
        
        return ResponseEntity.ok(stats);
    }
}
