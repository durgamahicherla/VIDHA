package com.vidha.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.vidha.entity.QuizResult;
import com.vidha.repository.QuizResultRepository;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "http://localhost:5173")
public class QuizResultController {

    private final QuizResultRepository quizResultRepository;

    public QuizResultController(QuizResultRepository quizResultRepository) {
        this.quizResultRepository = quizResultRepository;
    }

    @PostMapping("/results")
    public ResponseEntity<?> saveResult(
            @RequestBody QuizResult request,
            Authentication authentication) {

        if (request.getScore() < 0
                || request.getTotalQuestions() <= 0
                || request.getScore() > request.getTotalQuestions()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Invalid quiz result.")
            );
        }

        QuizResult result = new QuizResult();
        result.setUserEmail(authentication.getName());
        result.setScore(request.getScore());
        result.setTotalQuestions(request.getTotalQuestions());

        double percentage = (request.getScore() * 100.0)
                / request.getTotalQuestions();

        result.setPercentage(Math.round(percentage * 100.0) / 100.0);
        result.setCompletedAt(LocalDateTime.now());

        QuizResult savedResult = quizResultRepository.save(result);

        return ResponseEntity.ok(savedResult);
    }

    @GetMapping("/results")
    public List<QuizResult> getResults(Authentication authentication) {

        return quizResultRepository.findAll().stream()
                .filter(result -> result.getUserEmail()
                        .equals(authentication.getName()))
                .toList();
    }
}
