package com.movie.rental.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class RentalDto {
    private Long id;
    private Long userId;
    private Long movieId;
    private String movieTitle;
    private LocalDateTime rentalDate;
    private LocalDateTime returnDate;
    private String status;
}
