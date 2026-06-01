package com.movie.rental.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import com.movie.rental.listener.DatabaseDumpListener;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "tv_series")
@EntityListeners(DatabaseDumpListener.class)
public class TvSeries {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String genre;

    private Integer releaseYear;

    private Integer seasons;

    private boolean available = true;

    @Column(length = 2000)
    private String imageUrl;

    @Column(length = 2000)
    private String backgroundUrl;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private Double price = 14.99;

    @Column(nullable = false)
    private Double rentalPrice = 4.99;
}
