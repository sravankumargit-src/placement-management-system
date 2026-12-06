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

import com.placement.model.Placement;
import com.placement.repository.PlacementRepository;

@RestController
@RequestMapping("/api/placements")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://sravankumargit-src.github.io"
})
public class PlacementController {

    @Autowired
    private PlacementRepository placementRepository;

    @GetMapping
    public List<Placement> getAllPlacements() {
        return placementRepository.findAll();
    }

    @PostMapping
    public Placement addPlacement(@RequestBody Placement placement) {
        return placementRepository.save(placement);
    }

    @PutMapping("/{id}")
    public Placement updatePlacement(@PathVariable Long id, @RequestBody Placement placement) {
        placement.setId(id);
        return placementRepository.save(placement);
    }

    @DeleteMapping("/{id}")
    public void deletePlacement(@PathVariable Long id) {
        placementRepository.deleteById(id);
    }
}