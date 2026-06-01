package com.movie.rental.config;

import jakarta.annotation.PostConstruct;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class SchemaMigration {

    private final JdbcTemplate jdbcTemplate;

    public SchemaMigration(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostConstruct
    public void migrate() {
        try {
            // Make movie_id nullable in rentals table
            jdbcTemplate.execute("ALTER TABLE rentals MODIFY COLUMN movie_id BIGINT NULL");
        } catch (Exception e) {
            // Column may already be nullable or table doesn't exist yet
        }

        try {
            // Make movie_id nullable in reviews table
            jdbcTemplate.execute("ALTER TABLE reviews MODIFY COLUMN movie_id BIGINT NULL");
        } catch (Exception e) {
            // Column may already be nullable or table doesn't exist yet
        }

        try {
            // Ensure existing users with NULL active column get set to active (fixes login after adding active column)
            jdbcTemplate.execute("UPDATE users SET active = true WHERE active IS NULL");
        } catch (Exception e) {}

        try {
            // Fix NULL roles in older database records
            jdbcTemplate.execute("UPDATE users SET role = 'ADMIN' WHERE email = 'admin@test.com' AND role IS NULL");
            jdbcTemplate.execute("UPDATE users SET role = 'CUSTOMER' WHERE role IS NULL");
            
            // Failsafe: Ensure admin account is never disabled
            jdbcTemplate.execute("UPDATE users SET active = true WHERE email = 'admin@test.com'");
        } catch (Exception e) {}
    }
}
