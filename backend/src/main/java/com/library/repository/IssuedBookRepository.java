package com.library.repository;

import com.library.model.IssuedBook;
import com.library.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface IssuedBookRepository extends JpaRepository<IssuedBook, Long> {
    List<IssuedBook> findByUser(User user);
    List<IssuedBook> findByStatus(IssuedBook.Status status);
    List<IssuedBook> findByUserId(Long userId);
    List<IssuedBook> findByBookId(Long bookId);
    List<IssuedBook> findByDueDateBeforeAndStatus(LocalDate date, IssuedBook.Status status);
    
    @Query("SELECT i FROM IssuedBook i WHERE i.status = 'ISSUED' AND i.dueDate < CURRENT_DATE")
    List<IssuedBook> findOverdueBooks();
    
    @Query("SELECT SUM(i.fine) FROM IssuedBook i WHERE i.fine > 0")
    Double getTotalFineCollection();
}
