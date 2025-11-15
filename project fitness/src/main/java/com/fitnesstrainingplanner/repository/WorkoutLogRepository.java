package com.fitnesstrainingplanner.repository;

import com.fitnesstrainingplanner.model.User;
import com.fitnesstrainingplanner.model.WorkoutLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface WorkoutLogRepository extends JpaRepository<WorkoutLog, Long> {
    Optional<WorkoutLog> findTopByUserAndStatusOrderByDateDesc(User user, String status);
    
    List<WorkoutLog> findByUserAndStatusAndDateBetween(User user, String status, LocalDateTime startDate, LocalDateTime endDate);
}

