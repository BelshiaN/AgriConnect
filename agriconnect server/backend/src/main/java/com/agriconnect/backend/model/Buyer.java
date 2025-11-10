package com.agriconnect.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "buyers")
public class Buyer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String email;

    @Column(unique = true)
    private String buyerId;

    private String name;
    private String password;
    private String location;

    public Buyer() {}

    public Buyer(String buyerId, String name, String email, String password, String location) {
        this.buyerId = buyerId;
        this.name = name;
        this.email = email;
        this.password = password;
        this.location = location;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public String getBuyerId() { return buyerId; }
    public void setBuyerId(String buyerId) { this.buyerId = buyerId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
}
