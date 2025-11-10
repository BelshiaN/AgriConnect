import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import FarmerDashboard from "./pages/FarmerDashboard.jsx";
import BuyerDashboard from "./pages/BuyerDashboard.jsx";
import ProductList from "./pages/ProductList.jsx";
import Requests from "./pages/Requests.jsx";
import Reviews from "./pages/Reviews.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import CartPage from "./pages/CartPage.jsx";
import FarmerOrders from "./pages/FarmerOrders.jsx";
import MyOrders from "./pages/MyOrders.jsx";
import { testBackendConnection } from "./utils/apiTest.js"; // ✅ New import

function App() {
  useEffect(() => {
    testBackendConnection(); // ✅ Runs once when app loads
  }, []);

  return (
    <>
      <Header />
      <main className="container" style={{ minHeight: "70vh" }}>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/reviews" element={<Reviews />} />

          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboards */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmer"
            element={
              <ProtectedRoute role="farmer">
                <FarmerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmer/orders"
            element={
              <ProtectedRoute role="farmer">
                <FarmerOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer/orders"
            element={
              <ProtectedRoute role="buyer">
                <MyOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer"
            element={
              <ProtectedRoute role="buyer">
                <BuyerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Cart Page */}
          <Route path="/cart" element={<CartPage />} />

          {/* Fallback */}
          <Route path="*" element={<div className="card">Page not found</div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
