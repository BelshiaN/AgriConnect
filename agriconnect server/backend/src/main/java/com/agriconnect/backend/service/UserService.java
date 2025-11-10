package com.agriconnect.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.agriconnect.backend.model.User;
import com.agriconnect.backend.repository.UserRepository;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // ✅ Register a new user (Farmer or Buyer)
    public User register(User user) {
        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            throw new RuntimeException("User already exists with this email: " + user.getEmail());
        }

        // Default status for new users
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("buyer"); // optional default role
        }
        user.setStatus("pending");

        return userRepository.save(user);
    }

    // ✅ Find user by email and password (for login)
    public User findByEmailAndPassword(String email, String password) {
        return userRepository.findByEmailAndPassword(email, password).orElse(null);
    }

    // ✅ Admin can approve or reject users
    public User updateUserStatus(Long id, String status) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setStatus(status);
            return userRepository.save(user);
        } else {
            throw new RuntimeException("User not found with ID: " + id);
        }
    }
}
