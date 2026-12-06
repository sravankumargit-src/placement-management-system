package com.placement.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.model.Student;

// Gives findAll(), save(), deleteById() with no SQL
public interface StudentRepository extends JpaRepository<Student, Long> {
}