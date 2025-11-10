// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./Login.css";

export default function Register() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "buyer";
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    farmerId: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    location: "",
  });

  // ✅ Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle registration
  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      let url = "";
      let payload = {};

      // ✅ Different endpoint for Farmer / Buyer
      if (role === "farmer") {
        url = "http://localhost:8080/api/farmers";
        payload = {
          farmerId: formData.farmerId,
          name: formData.name,
          email: formData.email,
          password: formData.password,
          location: formData.location || "Not provided",
        };
      } else if (role === "buyer") {
        url = "http://localhost:8080/api/buyers/register";
        payload = {
          buyerId: "BUY" + Math.floor(Math.random() * 10000), // auto-generate Buyer ID
          name: formData.name,
          email: formData.email,
          password: formData.password,
          location: formData.location || "Not provided",
        };
      }

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert(`${role.charAt(0).toUpperCase() + role.slice(1)} registered successfully!`);
        navigate(`/login?role=${role}`);
      } else {
        console.error("Error:", await response.text());
        alert("Registration failed! Check backend connection or console logs.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Registration failed! Check backend connection or console logs.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 style={{ color: "crimson" }}>
          {role === "farmer"
            ? "Farmer Registration"
            : role === "buyer"
            ? "Buyer Registration"
            : "Admin Access"}
        </h2>

        <form onSubmit={handleRegister}>
          {role === "farmer" && (
            <div className="form-row">
              <label>Farmer ID</label>
              <input
                type="text"
                name="farmerId"
                value={formData.farmerId}
                onChange={handleChange}
                placeholder="Enter your Farmer ID"
                required
              />
            </div>
          )}

          <div className="form-row">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={`Enter your ${role} name`}
              required
            />
          </div>

          <div className="form-row">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="form-row">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              required
            />
          </div>

          <div className="form-row">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your location"
            />
          </div>

          <button type="submit">Register</button>
        </form>

        <p style={{ marginTop: 10 }}>
          Already have an account?{" "}
          <span
            style={{ color: "#4CAF50", cursor: "pointer" }}
            onClick={() => navigate(`/login?role=${role}`)}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}
