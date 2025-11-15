package com.fitnesstrainingplanner.model;

public class UserProgress {
    private String username;
    private String currentLevel;
    private int completedExercises;

    public UserProgress(String username) {
        this.username = username;
        this.currentLevel = "Beginner";
        this.completedExercises = 0;
    }

    public String getUsername() {
        return username;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public int getCompletedExercises() {
        return completedExercises;
    }

    public void completeExercise() {
        completedExercises++;
    }

    public void levelUp() {
        if (completedExercises >= 5) {
            completedExercises = 0;
            switch (currentLevel) {
                case "Beginner":
                    currentLevel = "Intermediate";
                    break;
                case "Intermediate":
                    currentLevel = "Advanced";
                    break;
                case "Advanced":
                    // Max level reached
                    break;
            }
        }
    }
}

