package com.placement.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.model.Company;

public interface CompanyRepository extends JpaRepository<Company, Long> {
}