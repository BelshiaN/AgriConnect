// 📂 src/pages/CartPage.jsx
import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext.jsx";
import "./CartPage.css";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const totalAmount = cart.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
    setTotal(totalAmount);
  }, [cart]);

  // ✅ Checkout function — now also notifies farmer
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const buyer = JSON.parse(localStorage.getItem("currentUser")) || {
      name: "Guest Buyer",
      email: "guest@example.com",
    };

    const existingBuyerOrders =
      JSON.parse(localStorage.getItem("buyerOrders")) || [];
    const existingFarmerOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // 🟢 Generate orders from cart items
    const newOrders = cart.map((item) => ({
      id: Date.now() + Math.random(),
      buyerName: buyer.name,
      buyerEmail: buyer.email,
      productName: item.name,
      quantity: item.qty || 1,
      price: item.price,
      total: item.price * (item.qty || 1),
      farmerEmail: item.farmerEmail || "unknown@farmer.com", // ✅ link to farmer
      status: "Pending",
      date: new Date().toLocaleString(),
    }));

    // 🟢 Save to both buyerOrders and orders
    const updatedBuyerOrders = [...existingBuyerOrders, ...newOrders];
    const updatedFarmerOrders = [...existingFarmerOrders, ...newOrders];

    localStorage.setItem("buyerOrders", JSON.stringify(updatedBuyerOrders));
    localStorage.setItem("orders", JSON.stringify(updatedFarmerOrders));

    // 🔄 Notify farmer dashboards
    window.dispatchEvent(new Event("storage"));

    alert("✅ Order placed successfully! Farmer will review it soon.");
    clearCart();
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">🛒 Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty (kg)</th>
                <th>Price (₹)</th>
                <th>Total (₹)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.qty || 1}</td>
                  <td>{item.price}</td>
                  <td>{item.price * (item.qty || 1)}</td>
                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.name)}
                    >
                      ❌ Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>
              🧾 Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
