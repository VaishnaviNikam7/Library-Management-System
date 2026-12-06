package com.library.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ReturnBookRequest {
    @NotNull(message = "Return date is required")
    private LocalDate returnDate;
    
    private String remarks;
}
