package com.agriconnect.backend.controller;

import com.agriconnect.backend.model.Buyer;
import com.agriconnect.backend.repository.BuyerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/buyers")
@CrossOrigin(origins = "http://localhost:3000")
public class BuyerController {

    @Autowired
    private BuyerRepository buyerRepository;

    @PostMapping("/register")
    public Buyer registerBuyer(@RequestBody Buyer buyer) {
        System.out.println("BuyerId from JSON = " + buyer.getBuyerId());
        return buyerRepository.save(buyer);
    }

    @GetMapping
    public List<Buyer> getAllBuyers() {
        return buyerRepository.findAll();
    }
}
