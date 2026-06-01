package com.movie.rental.controller;

import com.movie.rental.dto.RentalDto;
import com.movie.rental.model.Movie;
import com.movie.rental.model.Rental;
import com.movie.rental.model.RentalStatus;
import com.movie.rental.model.TvSeries;
import com.movie.rental.model.User;
import com.movie.rental.repository.MovieRepository;
import com.movie.rental.repository.RentalRepository;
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
@RequestMapping("/api/rentals")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173", "http://127.0.0.1:3000"})
public class RentalController {

    private final RentalRepository rentalRepository;
    private final MovieRepository movieRepository;
    private final TvSeriesRepository tvSeriesRepository;
    private final UserRepository userRepository;

    public RentalController(RentalRepository rentalRepository, MovieRepository movieRepository, TvSeriesRepository tvSeriesRepository, UserRepository userRepository) {
        this.rentalRepository = rentalRepository;
        this.movieRepository = movieRepository;
        this.tvSeriesRepository = tvSeriesRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/my")
    public List<RentalDto> getMyRentals() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        return rentalRepository.findByUserId(userDetails.getId())
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    // ---- Movie Rent/Buy ----

    @PostMapping("/rent/{movieId}")
    public ResponseEntity<?> rentMovie(@PathVariable Long movieId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        Movie movie = movieRepository.findById(movieId).orElseThrow();

        // Check if already rented (active)
        if (rentalRepository.existsByUserIdAndMovieIdAndStatus(user.getId(), movieId, RentalStatus.RENTED)) {
            return ResponseEntity.badRequest().body("You already have an active rental for this movie.");
        }

        // Check if already bought
        if (rentalRepository.existsByUserIdAndMovieIdAndStatus(user.getId(), movieId, RentalStatus.BOUGHT)) {
            return ResponseEntity.badRequest().body("You already own this movie.");
        }

        Rental rental = new Rental();
        rental.setUser(user);
        rental.setMovie(movie);
        rental.setRentalDate(LocalDateTime.now());
        rental.setStatus(RentalStatus.RENTED);

        rentalRepository.save(rental);

        return ResponseEntity.ok("Movie rented successfully.");
    }

    @PostMapping("/buy/{movieId}")
    public ResponseEntity<?> buyMovie(@PathVariable Long movieId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        Movie movie = movieRepository.findById(movieId).orElseThrow();

        // Check if already bought
        if (rentalRepository.existsByUserIdAndMovieIdAndStatus(user.getId(), movieId, RentalStatus.BOUGHT)) {
            return ResponseEntity.badRequest().body("You already own this movie.");
        }

        Rental rental = new Rental();
        rental.setUser(user);
        rental.setMovie(movie);
        rental.setRentalDate(LocalDateTime.now());
        rental.setStatus(RentalStatus.BOUGHT);

        rentalRepository.save(rental);

        return ResponseEntity.ok("Movie bought successfully.");
    }

    // ---- TV Series Rent/Buy ----

    @PostMapping("/tv/rent/{tvSeriesId}")
    public ResponseEntity<?> rentTvSeries(@PathVariable Long tvSeriesId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        TvSeries tvSeries = tvSeriesRepository.findById(tvSeriesId).orElseThrow();

        // Check if already rented (active)
        if (rentalRepository.existsByUserIdAndTvSeriesIdAndStatus(user.getId(), tvSeriesId, RentalStatus.RENTED)) {
            return ResponseEntity.badRequest().body("You already have an active rental for this TV series.");
        }

        // Check if already bought
        if (rentalRepository.existsByUserIdAndTvSeriesIdAndStatus(user.getId(), tvSeriesId, RentalStatus.BOUGHT)) {
            return ResponseEntity.badRequest().body("You already own this TV series.");
        }

        Rental rental = new Rental();
        rental.setUser(user);
        rental.setTvSeries(tvSeries);
        rental.setRentalDate(LocalDateTime.now());
        rental.setStatus(RentalStatus.RENTED);

        rentalRepository.save(rental);

        return ResponseEntity.ok("TV Series rented successfully.");
    }

    @PostMapping("/tv/buy/{tvSeriesId}")
    public ResponseEntity<?> buyTvSeries(@PathVariable Long tvSeriesId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        TvSeries tvSeries = tvSeriesRepository.findById(tvSeriesId).orElseThrow();

        // Check if already bought
        if (rentalRepository.existsByUserIdAndTvSeriesIdAndStatus(user.getId(), tvSeriesId, RentalStatus.BOUGHT)) {
            return ResponseEntity.badRequest().body("You already own this TV series.");
        }

        Rental rental = new Rental();
        rental.setUser(user);
        rental.setTvSeries(tvSeries);
        rental.setRentalDate(LocalDateTime.now());
        rental.setStatus(RentalStatus.BOUGHT);

        rentalRepository.save(rental);

        return ResponseEntity.ok("TV Series bought successfully.");
    }

    // ---- Check ownership ----

    @GetMapping("/check/movie/{movieId}")
    public ResponseEntity<?> checkMovieOwnership(@PathVariable Long movieId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        boolean bought = rentalRepository.existsByUserIdAndMovieIdAndStatus(userDetails.getId(), movieId, RentalStatus.BOUGHT);
        boolean rented = rentalRepository.existsByUserIdAndMovieIdAndStatus(userDetails.getId(), movieId, RentalStatus.RENTED);

        return ResponseEntity.ok(java.util.Map.of("bought", bought, "rented", rented));
    }

    @GetMapping("/check/tv-series/{tvSeriesId}")
    public ResponseEntity<?> checkTvSeriesOwnership(@PathVariable Long tvSeriesId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        boolean bought = rentalRepository.existsByUserIdAndTvSeriesIdAndStatus(userDetails.getId(), tvSeriesId, RentalStatus.BOUGHT);
        boolean rented = rentalRepository.existsByUserIdAndTvSeriesIdAndStatus(userDetails.getId(), tvSeriesId, RentalStatus.RENTED);

        return ResponseEntity.ok(java.util.Map.of("bought", bought, "rented", rented));
    }

    // ---- Return ----

    @PostMapping("/return/{rentalId}")
    public ResponseEntity<?> returnMovie(@PathVariable Long rentalId) {
        Rental rental = rentalRepository.findById(rentalId).orElseThrow();
        
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        if (!rental.getUser().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(403).body("You can only return your own rentals.");
        }

        if (rental.getStatus() == RentalStatus.RETURNED) {
            return ResponseEntity.badRequest().body("Already returned.");
        }

        rental.setStatus(RentalStatus.RETURNED);
        rental.setReturnDate(LocalDateTime.now());
        rentalRepository.save(rental);

        return ResponseEntity.ok("Returned successfully.");
    }

    private RentalDto convertToDto(Rental rental) {
        RentalDto dto = new RentalDto();
        dto.setId(rental.getId());
        dto.setUserId(rental.getUser().getId());
        if (rental.getMovie() != null) {
            dto.setMovieId(rental.getMovie().getId());
            dto.setMovieTitle(rental.getMovie().getTitle());
        } else if (rental.getTvSeries() != null) {
            dto.setMovieId(rental.getTvSeries().getId());
            dto.setMovieTitle(rental.getTvSeries().getTitle() + " (TV)");
        }
        dto.setRentalDate(rental.getRentalDate());
        dto.setReturnDate(rental.getReturnDate());
        dto.setStatus(rental.getStatus().name());
        return dto;
    }
}
