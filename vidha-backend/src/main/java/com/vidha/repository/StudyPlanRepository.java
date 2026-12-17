
package com.vidha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vidha.entity.StudyPlan;

public interface StudyPlanRepository
        extends JpaRepository<StudyPlan, Long> {

    List<StudyPlan> findByUserEmail(String userEmail);
}
