package com.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.placement.model.Company;
import com.placement.repository.CompanyRepository;
import com.placement.repository.PlacementRepository;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://sravankumargit-src.github.io"
})
public class CompanyController {

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private PlacementRepository placementRepository;

    @GetMapping
    public List<Company> getAllCompanies() {
        return companyRepository.findAll();
    }

    @PostMapping
    public Company addCompany(@RequestBody Company company) {
        return companyRepository.save(company);
    }

    @PutMapping("/{id}")
    public Company updateCompany(@PathVariable Long id, @RequestBody Company company) {
        company.setId(id);
        return companyRepository.save(company);
    }

    @DeleteMapping("/{id}")
    public void deleteCompany(@PathVariable Long id) {
        placementRepository.deleteAll(placementRepository.findByCompanyId(id));
        companyRepository.deleteById(id);
    }
}