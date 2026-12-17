
package com.vidha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.vidha.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

}
