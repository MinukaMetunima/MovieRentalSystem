package com.movie.rental.repository;

import com.movie.rental.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByMovieId(Long movieId);
    List<Review> findByTvSeriesId(Long tvSeriesId);
    List<Review> findByUserId(Long userId);
}
