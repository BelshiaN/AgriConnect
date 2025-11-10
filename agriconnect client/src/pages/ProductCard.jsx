// 📂 src/pages/ProductCard.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import "./ProductCard.css";

export default function ProductCard({ p }) {
  const { addToCart } = useCart();
  const [showPopup, setShowPopup] = useState(false);

  const handleBuyNow = () => setShowPopup(true);

  const handleConfirmPurchase = () => {
    // ✅ Get buyer info
    const buyer = JSON.parse(localStorage.getItem("currentUser")) || {
      name: "Guest Buyer",
      email: "guest@example.com",
    };

    // ✅ Create a new order object
    const newOrder = {
      id: Date.now() + Math.random(),
      buyerName: buyer.name,
      buyerEmail: buyer.email,
      productName: p.name,
      quantity: 1,
      price: p.price,
      total: p.price,
      status: "Pending",
      farmerName: p.farmer || "Unknown Farmer",
      farmerEmail: p.farmerEmail || "unknown@farmer.com",
      date: new Date().toLocaleString(),
    };

    // ✅ Step 1: Save to global "orders" (for FarmerOrders)
    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const updatedOrders = [...allOrders, newOrder];
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    // ✅ Step 2: Save to buyerOrders (for MyOrders)
    const buyerOrders = JSON.parse(localStorage.getItem("buyerOrders")) || [];
    const updatedBuyerOrders = [...buyerOrders, newOrder];
    localStorage.setItem("buyerOrders", JSON.stringify(updatedBuyerOrders));

    // ✅ Step 3: Add sale record for admin dashboard
    const soldProducts = JSON.parse(localStorage.getItem("soldProducts")) || [];
    const newSale = {
      name: p.name,
      qtySold: 1,
      price: p.price,
      date: new Date().toLocaleString(),
    };
    localStorage.setItem("soldProducts", JSON.stringify([...soldProducts, newSale]));

    // ✅ Trigger UI sync (for farmer & buyer)
    window.dispatchEvent(new Event("storage"));

    alert(`✅ Order placed successfully for ${p.name}!`);
    setShowPopup(false);
  };

  return (
    <div className="product-card">
      <img src={p.image} alt={p.name} className="product-img" />
      <h4>{p.name}</h4>
      <p>{p.qty} kg available</p>
      <p className="price">₹{p.price}/kg</p>

      <div className="btn-row">
        <button className="btn-add" onClick={() => addToCart(p)}>
          🛒 Add to Cart
        </button>
        <button className="btn-buy" onClick={handleBuyNow}>
          ⚡ Buy Now
        </button>
      </div>

      {/* ✅ Buy Now Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h3>Buy {p.name}</h3>
            <p>Price: ₹{p.price}/kg</p>
            <p>Quantity: 1 kg</p>
            <p>Total: ₹{p.price}</p>

            <button className="confirm-btn" onClick={handleConfirmPurchase}>
              Confirm Purchase
            </button>
            <button className="cancel-btn" onClick={() => setShowPopup(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
