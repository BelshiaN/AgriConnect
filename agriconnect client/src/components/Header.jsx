import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import logo from "../assets/logo.png";
import "./Header.css";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="container nav">
        {/* Brand on the far left */}
        <div className="brand-left">
          <Link to="/" className="brand-link">
            <img src={logo} alt="AgriConnect Logo" className="brand-logo" />
            <span className="brand-name">AgriConnect</span>
          </Link>
        </div>

        {/* Auth section on the far right */}
        <div className="auth-section">
          {user ? (
            <>
              {user.role === "buyer" && (
                <Link to="/cart" className="cart-btn">🛒 Cart</Link>
              )}
              <span className="user-greet">Hi, {user.name || user.role}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button className="login-btn" onClick={() => navigate("/")}>
              Home
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
