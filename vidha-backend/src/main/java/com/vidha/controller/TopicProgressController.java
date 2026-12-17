
package com.vidha.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.vidha.entity.TopicProgress;
import com.vidha.repository.TopicProgressRepository;

@RestController
@RequestMapping("/api/topics/progress")
@CrossOrigin(origins = "http://localhost:5173")
public class TopicProgressController {

    private final TopicProgressRepository topicProgressRepository;

    public TopicProgressController(
            TopicProgressRepository topicProgressRepository) {
        this.topicProgressRepository = topicProgressRepository;
    }

    // Get topics belonging to the logged-in user
    @GetMapping
    public List<TopicProgress> getTopicProgress(
            Authentication authentication) {

        return topicProgressRepository.findByUserEmail(
                authentication.getName()
        );
    }

    // Save or update a topic's completion status
    @PutMapping
    public ResponseEntity<?> updateTopicProgress(
            @RequestBody TopicProgress request,
            Authentication authentication) {

        if (request.getTopicId() == null
                || request.getTopicName() == null
                || request.getTopicName().isBlank()
                || request.getSubject() == null
                || request.getSubject().isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Invalid topic details.")
            );
        }

        String email = authentication.getName();

        TopicProgress topic = topicProgressRepository
                .findByUserEmailAndTopicId(
                        email,
                        request.getTopicId()
                )
                .orElse(new TopicProgress());

        topic.setUserEmail(email);
        topic.setTopicId(request.getTopicId());
        topic.setTopicName(request.getTopicName());
        topic.setSubject(request.getSubject());
        topic.setCompleted(request.isCompleted());
        topic.setUpdatedAt(LocalDateTime.now());

        return ResponseEntity.ok(
                topicProgressRepository.save(topic)
        );
    }
}
