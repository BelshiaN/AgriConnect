import React from "react";
import ProductList from "../pages/ProductList.jsx"; // ✅ Import your product list
import "./BuyerDashboard.css";

export default function BuyerDashboard() {
  return (
    <div className="buyer-dashboard">
      <h2>Buyer Dashboard</h2>

      <div className="card main-card">
        <h3>Browse Products by Category</h3>
        <p className="subtitle">Select a category below to explore farm-fresh produce.</p>

        {/* ✅ Show ProductList directly */}
        <ProductList />
      </div>
    </div>
  );
}
