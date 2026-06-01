package com.movie.rental.dto;

import lombok.Data;

@Data
public class ReviewDto {
    private Long id;
    private Long userId;
    private String userName;
    private Long movieId;
    private Long tvSeriesId;
    private Integer rating;
    private String comment;
}
