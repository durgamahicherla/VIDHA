package com.vidha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.vidha.entity.QuizResult;

public interface QuizResultRepository extends JpaRepository<QuizResult, Long> {
}
