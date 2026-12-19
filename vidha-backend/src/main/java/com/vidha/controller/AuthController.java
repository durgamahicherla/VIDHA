
package com.vidha.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.vidha.dto.SignupRequest;
import com.vidha.dto.LoginRequest;
import com.vidha.entity.AppUser;
import com.vidha.repository.AppUserRepository;
import com.vidha.security.JwtService;

@RestController
@RequestMapping("/api/auth")
//@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest request) {

        if (request.getFullName() == null || request.getFullName().isBlank()
                || request.getEmail() == null || request.getEmail().isBlank()
                || request.getPassword() == null || request.getPassword().length() < 8
                || request.getPreferredLanguage() == null
                || request.getPreferredLanguage().isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message",
                            "Please provide valid details. Password must contain at least 8 characters."));
        }

        String email = request.getEmail().trim().toLowerCase();

        if (appUserRepository.existsByEmail(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                    Map.of("message", "An account with this email already exists."));
        }

        AppUser user = new AppUser();
        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPreferredLanguage(request.getPreferredLanguage());

        AppUser savedUser = appUserRepository.save(user);

        String token = jwtService.generateToken(savedUser.getEmail());

        return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                        "id", savedUser.getId(),
                        "fullName", savedUser.getFullName(),
                        "email", savedUser.getEmail(),
                        "preferredLanguage", savedUser.getPreferredLanguage(),
                        "token", token,
                        "message", "Account created successfully."
                )
        );
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        if (request.getEmail() == null || request.getEmail().isBlank()
                || request.getPassword() == null || request.getPassword().isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Email and password are required."));
        }

        String email = request.getEmail().trim().toLowerCase();

        Optional<AppUser> optionalUser = appUserRepository.findByEmail(email);

        if (optionalUser.isEmpty()
                || !passwordEncoder.matches(
                        request.getPassword(),
                        optionalUser.get().getPassword())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("message", "Invalid email or password."));
        }

        AppUser user = optionalUser.get();

        String token = jwtService.generateToken(user.getEmail());

        return ResponseEntity.ok(
                Map.of(
                        "id", user.getId(),
                        "fullName", user.getFullName(),
                        "email", user.getEmail(),
                        "preferredLanguage", user.getPreferredLanguage(),
                        "token", token,
                        "message", "Login successful."
                )
        );
    }
}
