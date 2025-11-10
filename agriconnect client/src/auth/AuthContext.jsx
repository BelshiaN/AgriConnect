import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load logged-in user from storage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser) setUser(storedUser);
  }, []);

  // ✅ Login (Admin + Registered Users)
  const login = (email, password, role) => {
    // Hardcoded Admin credentials
    if (role === "admin" && email === "admin@agriconnect.com" && password === "admin123") {
      const adminUser = { name: "Admin", email, role };
      localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
      setUser(adminUser);
      return { success: true, role };
    }

    // Normal Users (farmers/buyers)
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) => u.email === email && u.password === password && u.role === role
    );

    if (!found) return { success: false, message: "User not found" };
    if (found.status !== "approved")
      return { success: false, message: "Account pending admin approval" };

    localStorage.setItem("loggedInUser", JSON.stringify(found));
    setUser(found);
    return { success: true, role: found.role };
  };

  // ✅ Register new buyer/farmer
  const register = (newUser) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ ...newUser, status: "pending" });
    localStorage.setItem("users", JSON.stringify(users));
  };

  // ✅ Admin Approve/Reject users
  const approveUser = (email, action) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updated = users.map((u) =>
      u.email === email
        ? { ...u, status: action === "accept" ? "approved" : "rejected" }
        : u
    );
    localStorage.setItem("users", JSON.stringify(updated));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, approveUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
