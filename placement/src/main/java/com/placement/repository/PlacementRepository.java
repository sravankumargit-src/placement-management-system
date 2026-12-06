package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.model.Placement;

public interface PlacementRepository extends JpaRepository<Placement, Long> {

    // Spring writes the SQL from the method name
    List<Placement> findByStudentId(Long studentId);

    List<Placement> findByCompanyId(Long companyId);
}