package com.movie.rental.aspect;

import com.movie.rental.service.DatabaseDumpService;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DatabaseDumpAspect {

    @Autowired
    private DatabaseDumpService databaseDumpService;

    // Trigger the dump after any save, saveAll, delete, or deleteAll method in any repository completes successfully
    @AfterReturning("execution(* com.movie.rental.repository.*.save*(..)) || " +
                    "execution(* com.movie.rental.repository.*.delete*(..))")
    public void afterDatabaseChange() {
        databaseDumpService.dumpDatabaseToFile();
    }
}
