package com.movie.rental.controller;

import com.movie.rental.dto.ReviewDto;
import com.movie.rental.model.Movie;
import com.movie.rental.model.Review;
import com.movie.rental.model.TvSeries;
import com.movie.rental.model.User;
import com.movie.rental.repository.MovieRepository;
import com.movie.rental.repository.ReviewRepository;
import com.movie.rental.repository.TvSeriesRepository;
import com.movie.rental.repository.UserRepository;
import com.movie.rental.security.UserDetailsImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173", "http://127.0.0.1:3000"})
public class ReviewController {

    private final ReviewRepository reviewRepository;
    private final MovieRepository movieRepository;
    private final TvSeriesRepository tvSeriesRepository;
    private final UserRepository userRepository;

    public ReviewController(ReviewRepository reviewRepository, MovieRepository movieRepository, TvSeriesRepository tvSeriesRepository, UserRepository userRepository) {
        this.reviewRepository = reviewRepository;
        this.movieRepository = movieRepository;
        this.tvSeriesRepository = tvSeriesRepository;
        this.userRepository = userRepository;
    }

    // ---- Movie Reviews ----

    @GetMapping("/movie/{movieId}")
    public List<ReviewDto> getReviewsForMovie(@PathVariable Long movieId) {
        return reviewRepository.findByMovieId(movieId)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @PostMapping("/movie/{movieId}")
    public ResponseEntity<?> addMovieReview(@PathVariable Long movieId, @RequestBody ReviewDto reviewDto) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        Movie movie = movieRepository.findById(movieId).orElseThrow();

        Review review = new Review();
        review.setUser(user);
        review.setMovie(movie);
        review.setRating(reviewDto.getRating());
        review.setComment(reviewDto.getComment());
        review.setCreatedAt(LocalDateTime.now());

        reviewRepository.save(review);
        return ResponseEntity.ok("Review added successfully.");
    }

    // ---- TV Series Reviews ----

    @GetMapping("/tv-series/{tvSeriesId}")
    public List<ReviewDto> getReviewsForTvSeries(@PathVariable Long tvSeriesId) {
        return reviewRepository.findByTvSeriesId(tvSeriesId)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @PostMapping("/tv-series/{tvSeriesId}")
    public ResponseEntity<?> addTvSeriesReview(@PathVariable Long tvSeriesId, @RequestBody ReviewDto reviewDto) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        TvSeries tvSeries = tvSeriesRepository.findById(tvSeriesId).orElseThrow();

        Review review = new Review();
        review.setUser(user);
        review.setTvSeries(tvSeries);
        review.setRating(reviewDto.getRating());
        review.setComment(reviewDto.getComment());
        review.setCreatedAt(LocalDateTime.now());

        reviewRepository.save(review);
        return ResponseEntity.ok("Review added successfully.");
    }

    private ReviewDto convertToDto(Review review) {
        ReviewDto dto = new ReviewDto();
        dto.setId(review.getId());
        dto.setUserId(review.getUser().getId());
        dto.setUserName(review.getUser().getName());
        if (review.getMovie() != null) {
            dto.setMovieId(review.getMovie().getId());
        }
        if (review.getTvSeries() != null) {
            dto.setTvSeriesId(review.getTvSeries().getId());
        }
        dto.setRating(review.getRating());
        dto.setComment(review.getComment());
        return dto;
    }
}
