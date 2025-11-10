import React, { useEffect, useState } from "react";
import "./FarmerOrders.css";

export default function FarmerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = () => {
      const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(allOrders);
    };

    // Initial load
    loadOrders();

    // ✅ Live update when localStorage changes
    window.addEventListener("storage", loadOrders);
    return () => window.removeEventListener("storage", loadOrders);
  }, []);

  const handleAction = (orderId, action) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status: action } : order
    );

    // Save updates to localStorage
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setOrders(updatedOrders);

    // ✅ Also update buyerOrders (so it reflects in buyer’s “My Orders”)
    const buyerOrders = JSON.parse(localStorage.getItem("buyerOrders")) || [];
    const updatedBuyerOrders = buyerOrders.map((b) =>
      b.id === orderId ? { ...b, status: action } : b
    );
    localStorage.setItem("buyerOrders", JSON.stringify(updatedBuyerOrders));

    // ✅ Trigger dashboard update
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="farmer-orders">
      <h2>Buyer Orders</h2>
      <p className="subtitle">Manage and confirm orders placed by buyers.</p>

      {orders.length === 0 ? (
        <p className="empty">No new orders yet.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty (kg)</th>
              <th>Price (₹/kg)</th>
              <th>Total (₹)</th>
              <th>Buyer</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index}>
                <td>{order.productName}</td>
                <td>{order.qty}</td>
                <td>{order.price}</td>
                <td>{order.total}</td>
                <td>{order.buyer}</td>
                <td>
                  <span
                    className={`status ${
                      order.status === "Accepted"
                        ? "accepted"
                        : order.status === "Rejected"
                        ? "rejected"
                        : "pending"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>
                  {order.status === "Pending" ? (
                    <>
                      <button
                        className="accept-btn"
                        onClick={() => handleAction(order.id, "Accepted")}
                      >
                        ✅ Accept
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleAction(order.id, "Rejected")}
                      >
                        ❌ Reject
                      </button>
                    </>
                  ) : (
                    <em>{order.status}</em>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
