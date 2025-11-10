import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import "./Login.css";

export default function Login() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "buyer";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    const result = login(email, password, role);

    if (!result.success) {
      alert(result.message || "Login failed!");
      return;
    }

    alert(`Welcome ${role === "admin" ? "Admin" : role}!`);
    if (result.role === "admin") navigate("/admin");
    else if (result.role === "farmer") navigate("/farmer");
    else navigate("/buyer");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 style={{ color: "crimson" }}>
          {role === "admin" ? "Admin Login" : `Login as ${role}`}
        </h2>

        <form onSubmit={handleLogin}>
          <div className="form-row">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit">Login</button>
        </form>

        {role !== "admin" && (
          <p style={{ marginTop: 10 }}>
            Don’t have an account?{" "}
            <span
              style={{ color: "#4CAF50", cursor: "pointer" }}
              onClick={() => navigate(`/register?role=${role}`)}
            >
              Register here
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
