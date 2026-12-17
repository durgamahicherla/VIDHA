
package com.vidha.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.vidha.service.AuraAIService;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AuraAIController {

    private final AuraAIService auraAIService;

    public AuraAIController(AuraAIService auraAIService) {
        this.auraAIService = auraAIService;
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chat(
            @RequestBody Map<String, String> request) {

        String message = request.get("message");

        if (message == null || message.isBlank()) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Please enter a message.")
            );
        }

        try {
            String reply = auraAIService.generateResponse(message);

            return ResponseEntity.ok(
                Map.of("reply", reply)
            );

        } catch (Exception e) {
            e.printStackTrace();

            return ResponseEntity.internalServerError().body(
                Map.of("message", "Aura could not generate a response. Please try again.")
            );
        }
    }
}
