package com.agriconnect.backend.controller;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.*;

import com.agriconnect.backend.model.Farmer;
import com.agriconnect.backend.repository.FarmerRepository;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/farmers")
public class FarmerController {

    @Autowired
    private FarmerRepository farmerRepository;

    // ✅ Get all farmers
    @GetMapping
    public List<Farmer> getAllFarmers() {
        return farmerRepository.findAll();
    }

    // ✅ Register a new farmer
    @PostMapping
    public Farmer addFarmer(@RequestBody Farmer farmer) {
        return farmerRepository.save(farmer);
    }

    // ✅ Farmer login endpoint
    @PostMapping("/login")
public ResponseEntity<?> loginFarmer(@RequestBody Map<String, String> credentials) {
    String email = credentials.get("email");
    String password = credentials.get("password");

    Farmer farmer = farmerRepository.findByEmail(email);

    if (farmer == null) {
        return ResponseEntity.status(404).body("Farmer not found");
    }

    if (!farmer.getPassword().equals(password)) {
        return ResponseEntity.status(401).body("Invalid password");
    }

    // ✅ Return only relevant info (avoid sending password)
    Map<String, Object> response = new HashMap<>();
    response.put("id", farmer.getFarmerId());
    response.put("name", farmer.getName());
    response.put("email", farmer.getEmail());
    response.put("location", farmer.getLocation());

    return ResponseEntity.ok(response);
}

}
