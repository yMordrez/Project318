package com.fitnesstrainingplanner.controller;

import com.fitnesstrainingplanner.model.Exercise;
import com.fitnesstrainingplanner.model.UserProgress;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@RestController
@CrossOrigin(origins = "*")
public class FitnessController {

    private List<Exercise> exercises = new ArrayList<>();
    private List<UserProgress> users = new ArrayList<>();

    public FitnessController() {
        // Initialize with example data
        exercises.add(new Exercise(null, "Push-ups", "Chest", 15, "Beginner"));
        exercises.add(new Exercise(null, "Squats", "Legs", 20, "Beginner"));
        exercises.add(new Exercise(null, "Plank", "Core", 30, "Intermediate"));
        exercises.add(new Exercise(null, "Burpees", "Full Body", 12, "Advanced"));
    }

    @GetMapping("/exercises")
    public List<Exercise> getAllExercises() {
        return exercises;
    }

    @PostMapping("/exercises/add")
    public String addExercise(@RequestParam String name,
                              @RequestParam String muscleGroup,
                              @RequestParam int reps,
                              @RequestParam String level) {
        exercises.add(new Exercise(null, name, muscleGroup, reps, level));
        return "Exercise added successfully";
    }

    @GetMapping("/exercises/today")
    public Exercise getTodayExercise() {
        if (exercises.isEmpty()) {
            return null;
        }
        Random random = new Random();
        return exercises.get(random.nextInt(exercises.size()));
    }

    @PostMapping("/user/complete")
    public UserProgress completeExercise(@RequestParam String username) {
        // Find user or create new
        UserProgress user = users.stream()
                .filter(u -> u.getUsername().equals(username))
                .findFirst()
                .orElse(new UserProgress(username));

        if (!users.contains(user)) {
            users.add(user);
        }

        // Mark exercise as complete
        user.completeExercise();
        
        // Check for level up
        user.levelUp();

        return user;
    }

    @GetMapping("/user/status")
    public List<UserProgress> getUsersStatus() {
        return users;
    }
}

