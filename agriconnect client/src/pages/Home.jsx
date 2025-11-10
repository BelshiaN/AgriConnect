import React from "react";
import Carousel from "../components/Carousel.jsx";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const slides = [
    {
      title: "Fresh Farm Delights",
      subtitle: "From local farms directly to your home.",
      
    },
    {
      title: "Empowering Farmers",
      subtitle: "Fair prices and transparent trade.",
    },
    {
      title: "Trusted Market",
      subtitle: "Connecting farmers and buyers seamlessly.",
    },
  ];

  return (
    <div className="home-container">
      {/* Carousel Section */}
      <Carousel slides={slides} />

      {/* Role Selection Section */}
      <div className="home-grid">
        {/* ===== Farmer Section ===== */}
        <div className="home-card farmer-card">
          <h3>Farmer</h3>
          <p className="small">
            Register and sell your fresh produce directly to buyers.
          </p>
          <div className="button-group">
            <Link to="/register?role=farmer" className="cta">
              Register as Farmer
            </Link>
            <Link to="/login?role=farmer" className="secondary-btn">
              Login as Farmer
            </Link>
          </div>
        </div>

        {/* ===== Buyer Section ===== */}
        <div className="home-card buyer-card">
          <h3>Buyer</h3>
          <p className="small">
            Create an account to browse and purchase quality farm products.
          </p>
          <div className="button-group">
            <Link to="/register?role=buyer" className="cta">
              Register as Buyer
            </Link>
            <Link to="/login?role=buyer" className="secondary-btn">
              Login as Buyer
            </Link>
          </div>
        </div>

        {/* ===== Admin Section ===== */}
        <div className="home-card admin-card">
          <h3>Admin</h3>
          <p className="small">
            Access the system to approve user requests and monitor sales.
          </p>
          <div className="button-group">
            <Link to="/login?role=admin" className="cta admin-btn">
              Login as Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

