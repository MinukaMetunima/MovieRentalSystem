package com.movie.rental.repository;

import com.movie.rental.model.Rental;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RentalRepository extends JpaRepository<Rental, Long> {
    List<Rental> findByUserId(Long userId);
    List<Rental> findByMovieId(Long movieId);
    boolean existsByUserIdAndMovieIdAndStatus(Long userId, Long movieId, com.movie.rental.model.RentalStatus status);
    boolean existsByUserIdAndTvSeriesIdAndStatus(Long userId, Long tvSeriesId, com.movie.rental.model.RentalStatus status);
    long countByMovieIdAndStatus(Long movieId, com.movie.rental.model.RentalStatus status);
    long countByTvSeriesIdAndStatus(Long tvSeriesId, com.movie.rental.model.RentalStatus status);
}
