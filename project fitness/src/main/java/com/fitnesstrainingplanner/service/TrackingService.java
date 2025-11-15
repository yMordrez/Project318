package com.fitnesstrainingplanner.service;

import com.fitnesstrainingplanner.exception.ResourceNotFoundException;
import com.fitnesstrainingplanner.model.Exercise;
import com.fitnesstrainingplanner.model.User;
import com.fitnesstrainingplanner.model.WorkoutLog;
import com.fitnesstrainingplanner.repository.ExerciseRepository;
import com.fitnesstrainingplanner.repository.UserRepository;
import com.fitnesstrainingplanner.repository.WorkoutLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class TrackingService {

    private final WorkoutLogRepository workoutLogRepository;
    private final UserRepository userRepository;
    private final ExerciseRepository exerciseRepository;

    @Autowired
    public TrackingService(WorkoutLogRepository workoutLogRepository,
                           UserRepository userRepository,
                           ExerciseRepository exerciseRepository) {
        this.workoutLogRepository = workoutLogRepository;
        this.userRepository = userRepository;
        this.exerciseRepository = exerciseRepository;
    }

    public WorkoutLog logWorkoutCompletion(Long userId, Long exerciseId, Integer durationMinutes) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        
        Exercise exercise = exerciseRepository.findById(exerciseId)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise not found with id: " + exerciseId));

        WorkoutLog workoutLog = new WorkoutLog();
        workoutLog.setUser(user);
        workoutLog.setExercise(exercise);
        workoutLog.setDurationMinutes(durationMinutes);
        workoutLog.setStatus("COMPLETED");
        workoutLog.setDate(LocalDateTime.now());

        WorkoutLog savedLog = workoutLogRepository.save(workoutLog);

        // Update user's completed count and last workout date
        user.setCompletedCount(user.getCompletedCount() + 1);
        user.setLastWorkoutDate(LocalDateTime.now());
        userRepository.save(user);

        return savedLog;
    }

    public Integer calculateStreak(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        LocalDate today = LocalDate.now();
        int streak = 0;
        LocalDate currentDate = today;

        while (true) {
            LocalDateTime startOfDay = currentDate.atStartOfDay();
            LocalDateTime endOfDay = currentDate.atTime(LocalTime.MAX);

            List<WorkoutLog> logs = workoutLogRepository.findByUserAndStatusAndDateBetween(
                    user, "COMPLETED", startOfDay, endOfDay);

            if (logs.isEmpty()) {
                // If today has no workouts, check if yesterday had workouts
                // If yesterday had workouts, streak continues from yesterday
                if (currentDate.equals(today)) {
                    // Check yesterday
                    LocalDate yesterday = today.minusDays(1);
                    LocalDateTime startOfYesterday = yesterday.atStartOfDay();
                    LocalDateTime endOfYesterday = yesterday.atTime(LocalTime.MAX);
                    List<WorkoutLog> yesterdayLogs = workoutLogRepository.findByUserAndStatusAndDateBetween(
                            user, "COMPLETED", startOfYesterday, endOfYesterday);
                    if (yesterdayLogs.isEmpty()) {
                        break; // No streak
                    }
                    // Continue checking backwards from yesterday
                    currentDate = yesterday;
                    continue;
                } else {
                    break; // Gap found, streak broken
                }
            }

            streak++;
            currentDate = currentDate.minusDays(1);

            // Limit streak calculation to prevent infinite loops (e.g., max 365 days)
            if (streak >= 365) {
                break;
            }
        }

        return streak;
    }

    public Map<String, Long> getMuscleAnalysis(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        List<WorkoutLog> completedLogs = workoutLogRepository.findByUserAndStatusAndDateBetween(
                user, "COMPLETED", LocalDateTime.of(1970, 1, 1, 0, 0), LocalDateTime.now());

        return completedLogs.stream()
                .collect(Collectors.groupingBy(
                        log -> log.getExercise().getMuscleGroup(),
                        Collectors.counting()
                ));
    }
}

