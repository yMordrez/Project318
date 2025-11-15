package com.fitnesstrainingplanner.controller;

import com.fitnesstrainingplanner.model.WorkoutLog;
import com.fitnesstrainingplanner.service.TrackingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/tracking")
@CrossOrigin(origins = "*")
public class TrackingController {

    private final TrackingService trackingService;

    @Autowired
    public TrackingController(TrackingService trackingService) {
        this.trackingService = trackingService;
    }

    @GetMapping("/{userId}/streak")
    public ResponseEntity<Integer> getStreak(@PathVariable Long userId) {
        Integer streak = trackingService.calculateStreak(userId);
        return ResponseEntity.ok(streak);
    }

    @GetMapping("/{userId}/muscle-analysis")
    public ResponseEntity<Map<String, Long>> getMuscleAnalysis(@PathVariable Long userId) {
        Map<String, Long> analysis = trackingService.getMuscleAnalysis(userId);
        return ResponseEntity.ok(analysis);
    }
}

