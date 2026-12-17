
package com.vidha.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class Healthcontroller {

    @GetMapping("/api/health")
    public Map<String, String> healthCheck() {

        return Map.of(
            "status", "UP",
            "application", "VIDHA 2.0 Backend"
        );
    }
}
