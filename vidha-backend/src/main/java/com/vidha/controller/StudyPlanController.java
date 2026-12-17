
package com.vidha.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.vidha.entity.StudyPlan;
import com.vidha.repository.StudyPlanRepository;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/study-plans")
@CrossOrigin(origins = "http://localhost:5173")
public class StudyPlanController {

    private final StudyPlanRepository studyPlanRepository;

    public StudyPlanController(
            StudyPlanRepository studyPlanRepository) {
        this.studyPlanRepository = studyPlanRepository;
    }

    @GetMapping
    public List<StudyPlan> getStudyPlans(
            Authentication authentication) {

        return studyPlanRepository.findByUserEmail(
                authentication.getName()
        );


    }


@PostMapping
public StudyPlan saveStudyPlan(
        @RequestBody StudyPlan request,
        Authentication authentication) {

    request.setId(null);
    request.setUserEmail(authentication.getName());

    if (request.getSubjects() != null) {
        request.getSubjects().forEach(subject -> {
            subject.setId(null);
            subject.setStudyPlan(request);
        });
    }

    return studyPlanRepository.save(request);


}

@DeleteMapping("/{id}")
public ResponseEntity<?> deleteStudyPlan(
        @PathVariable Long id,
        Authentication authentication) {

    StudyPlan plan = studyPlanRepository.findById(id)
            .orElse(null);

    if (plan == null) {
        return ResponseEntity.notFound().build();
    }

    if (!plan.getUserEmail().equals(authentication.getName())) {
        return ResponseEntity.status(403)
                .body("You cannot delete another user's study plan.");
    }

    studyPlanRepository.delete(plan);

    return ResponseEntity.ok(
            java.util.Map.of("message", "Study plan deleted successfully.")
    );
}


}
