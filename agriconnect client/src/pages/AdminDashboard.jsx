// 📂 src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "../auth/AuthContext";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const { approveUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [soldProducts, setSoldProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // ✅ Load all data and auto-refresh on changes
  
  useEffect(() => {
    const loadData = () => {
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const storedProducts = JSON.parse(localStorage.getItem("soldProducts")) || [];
      const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];

      setUsers(storedUsers);
      setSoldProducts(storedProducts);
      setOrders(storedOrders);
    };

    loadData();
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  // ✅ Approve / Reject user accounts
  const handleAction = (email, action) => {
    approveUser(email, action);
    setUsers((prev) =>
      prev.map((u) =>
        u.email === email
          ? { ...u, status: action === "accept" ? "approved" : "rejected" }
          : u
      )
    );
  };

  // === 📊 Stats Calculations ===
  const totalRevenue = soldProducts.reduce(
    (sum, p) => sum + p.price * p.qtySold,
    0
  );
  const totalProducts = soldProducts.length;
  const totalQuantity = soldProducts.reduce((sum, p) => sum + p.qtySold, 0);

  const acceptedOrders = orders.filter((o) => o.status === "accepted").length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;

  // === 🧺 Category Breakdown ===
  const categoryMap = {
    Vegetables: ["Tomato", "Onion", "Potato", "Carrot", "Beetroot"],
    Fruits: ["Apple", "Banana", "Mango", "Orange", "Kiwi"],
    Grains: ["Rice", "Wheat", "Corn", "Oats", "Millet"],
    Pulses: [
      "Red Gram",
      "Green Gram",
      "Black Gram",
      "Bengal Gram",
      "Soyabean",
    ],
    Nuts: ["Cashew", "Almond", "Walnut", "Pistachio", "Peanut"],
  };

  const categoryData = Object.keys(categoryMap).map((cat) => {
    const categorySales = soldProducts.filter((p) =>
      categoryMap[cat].includes(p.name)
    );
    const revenue = categorySales.reduce(
      (sum, p) => sum + p.price * p.qtySold,
      0
    );
    return { category: cat, revenue };
  });

  // === 📈 Product-level Chart Data ===
  const productChartData = soldProducts.map((p) => ({
    name: p.name,
    revenue: p.price * p.qtySold,
  }));

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <p className="subtitle">Monitor users, orders, and sales performance</p>

      {/* === Summary Stats === */}
      <div className="stats-grid">
        <div className="stat-card green">
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="stat-card blue">
          <h3>Products Sold</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="stat-card orange">
          <h3>Total Quantity Sold</h3>
          <p>{totalQuantity} kg</p>
        </div>
        <div className="stat-card violet">
          <h3>Accepted Orders</h3>
          <p>{acceptedOrders}</p>
        </div>
        <div className="stat-card red">
          <h3>Pending Orders</h3>
          <p>{pendingOrders}</p>
        </div>
      </div>

      {/* === User Approvals === */}
      <div className="approval-section">
        <h3>Pending User Approvals</h3>
        <table className="approval-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5">No users found.</td>
              </tr>
            ) : (
              users.map((u, i) => (
                <tr key={i}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{u.status}</td>
                  <td>
                    <button onClick={() => handleAction(u.email, "accept")}>
                      ✅ Approve
                    </button>{" "}
                    <button onClick={() => handleAction(u.email, "reject")}>
                      ❌ Reject
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* === Charts === */}
      <div className="charts-section">
        <h3>Revenue by Product</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={productChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#4CAF50" name="Revenue (₹)" />
          </BarChart>
        </ResponsiveContainer>

        <h3>Revenue by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#2E7D32" name="Revenue (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
