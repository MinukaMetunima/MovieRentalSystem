package com.movie.rental.listener;

import com.movie.rental.service.DatabaseDumpService;
import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

@Component
public class DatabaseDumpListener {

    private final DatabaseDumpService databaseDumpService;

    // Use constructor injection; in Spring Boot, Hibernate can resolve listeners as Spring beans
    @Autowired
    public DatabaseDumpListener(@Lazy DatabaseDumpService databaseDumpService) {
        this.databaseDumpService = databaseDumpService;
    }

    @PostPersist
    @PostUpdate
    @PostRemove
    public void onDatabaseChange(Object entity) {
        if (databaseDumpService != null) {
            databaseDumpService.dumpDatabaseToFile();
        }
    }
}
