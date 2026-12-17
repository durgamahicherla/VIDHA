
package com.vidha.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;

@Service
public class AuraAIService {

    private final Client geminiClient;

    public AuraAIService(
            @Value("${gemini.api.key}") String apiKey) {

        this.geminiClient = Client.builder()
                .apiKey(apiKey)
                .build();
    }

    public String generateResponse(String userMessage) {

        String prompt = """
                You are Aura, an AI Study Buddy for BTech students.

                Help students understand difficult concepts,
                prepare for exams, learn programming and stay motivated.

                Reply in Telugu or English based on the user's language.
                Keep explanations clear, friendly and beginner-friendly.

                Student's message:
                """ + userMessage;

        GenerateContentResponse response =
                geminiClient.models.generateContent(
                        "gemini-3.5-flash-lite",
                        prompt,
                        null
                );

        return response.text();
    }
}
