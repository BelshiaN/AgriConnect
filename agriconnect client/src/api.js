// src/api.js
import axios from "axios";

// ✅ Base URL of your Spring Boot backend
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8080/api",
  timeout: 10000,
});

// ✅ Automatically attach token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//
// ======================
// AUTH ENDPOINTS
// ======================
//

// 🔹 Farmer Registration
export async function registerFarmer(payload) {
  // POST /api/farmers/register
  const res = await api.post("/farmers/register", payload);
  return res.data;
}

// 🔹 Farmer Login
export async function loginFarmer(credentials) {
  // POST /api/farmers/login
  const res = await api.post("/farmers/login", credentials);
  return res.data;
}

// 🔹 Buyer Registration
export async function registerBuyer(payload) {
  const res = await api.post("/buyers/register", payload);
  return res.data;
}

// 🔹 Buyer Login
export async function loginBuyer(credentials) {
  const res = await api.post("/buyers/login", credentials);
  return res.data;
}

// 🔹 Admin Login
export async function loginAdmin(credentials) {
  const res = await api.post("/admin/login", credentials);
  return res.data;
}

//
// ======================
// ADMIN DASHBOARD ENDPOINTS
// ======================
//
export async function fetchDashboardStats() {
  const res = await api.get("/admin/stats");
  return res.data;
}

export async function fetchUsers() {
  const res = await api.get("/admin/users");
  return res.data;
}

export async function approveUser(userId, action) {
  const res = await api.post(`/admin/users/${userId}/${action}`);
  return res.data;
}

//
// ======================
// PRODUCT ENDPOINTS
// ======================
//
export async function fetchProducts() {
  const res = await api.get("/products");
  return res.data;
}

export async function postProduct(payload) {
  const res = await api.post("/products", payload);
  return res.data;
}

//
// ======================
// REQUEST & REVIEW
// ======================
//
export async function fetchRequests() {
  const res = await api.get("/requests");
  return res.data;
}

export async function postReview(payload) {
  const res = await api.post("/reviews", payload);
  return res.data;
}

export default api;
