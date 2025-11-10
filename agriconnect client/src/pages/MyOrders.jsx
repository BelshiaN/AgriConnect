// 📂 src/pages/MyOrders.jsx
import React, { useEffect, useState } from "react";
import "./MyOrders.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = () => {
      const allOrders = JSON.parse(localStorage.getItem("buyerOrders")) || [];
      const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
      const myOrders = allOrders.filter(
        (o) => o.buyerEmail === currentUser.email
      );
      setOrders(myOrders);
    };

    loadOrders();
    window.addEventListener("storage", loadOrders);
    return () => window.removeEventListener("storage", loadOrders);
  }, []);

  return (
    <div className="my-orders">
      <h2>🧾 My Orders</h2>
      <p className="subtitle">Track your purchases and status in real-time.</p>

      {orders.length === 0 ? (
        <p className="empty">You haven’t placed any orders yet.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty (kg)</th>
              <th>Price (₹/kg)</th>
              <th>Total (₹)</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.productName}</td>
                <td>{o.quantity}</td>
                <td>{o.price}</td>
                <td>{o.total}</td>
                <td>{o.date}</td>
                <td>
                  <span
                    className={`status ${
                      o.status === "Accepted"
                        ? "accepted"
                        : o.status === "Rejected"
                        ? "rejected"
                        : "pending"
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
