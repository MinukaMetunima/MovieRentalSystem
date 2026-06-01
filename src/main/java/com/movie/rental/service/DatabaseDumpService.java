package com.movie.rental.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.util.List;
import java.util.Map;

@Service
public class DatabaseDumpService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private final String[] TABLES = {"users", "movies", "tv_series", "rentals", "reviews"};

    public void dumpDatabaseToFile() {
        try (BufferedWriter writer = new BufferedWriter(new FileWriter("d:/OOP PROJECT/MovieRentalSystem/database_data.txt"))) {
            for (String table : TABLES) {
                writer.write("=== TABLE: " + table + " ===\n");
                
                List<Map<String, Object>> rows = jdbcTemplate.queryForList("SELECT * FROM " + table);
                if (!rows.isEmpty()) {
                    // Write header
                    Map<String, Object> firstRow = rows.get(0);
                    writer.write(String.join("\t", firstRow.keySet()) + "\n");
                    
                    // Write data
                    for (Map<String, Object> row : rows) {
                        StringBuilder sb = new StringBuilder();
                        for (Object value : row.values()) {
                            sb.append(value == null ? "NULL" : value.toString().replace("\n", "\\n").replace("\r", "")).append("\t");
                        }
                        writer.write(sb.toString().trim() + "\n");
                    }
                }
                writer.write("\n\n");
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
