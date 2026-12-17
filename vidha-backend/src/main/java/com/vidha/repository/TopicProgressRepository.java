
package com.vidha.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vidha.entity.TopicProgress;

public interface TopicProgressRepository
        extends JpaRepository<TopicProgress, Long> {

    List<TopicProgress> findByUserEmail(String userEmail);

    Optional<TopicProgress> findByUserEmailAndTopicId(
            String userEmail,
            Long topicId
    );
}
