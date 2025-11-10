import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./FarmerDashboard.css";

export default function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    qty: "",
    price: "",
  });

  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {
    name: "Unknown Farmer",
    email: "farmer@demo.com",
  };

  // ✅ Predefined master product list
  const allProductOptions = [
    "Tomato",
    "Potato",
    "Onion",
    "Carrot",
    "Beetroot",
    "Apple",
    "Banana",
    "Mango",
    "Orange",
    "Kiwi",
    "Rice",
    "Wheat",
    "Corn",
    "Oats",
    "Millet",
    "Red Gram",
    "Green Gram",
    "Black Gram",
    "Bengal Gram",
    "Soyabean",
    "Cashew",
    "Almond",
    "Walnut",
    "Pistachio",
    "Peanut",
  ];

  // ✅ Load farmer products
  useEffect(() => {
    const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const myProducts = allProducts.filter(
      (p) => p.farmerEmail === currentUser.email
    );
    setProducts(myProducts);
  }, []);

  // ✅ Save to localStorage and update state
  const saveProducts = (updatedFarmerProducts) => {
    const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];

    // Remove existing entries for this farmer
    const filtered = allProducts.filter(
      (p) => p.farmerEmail !== currentUser.email
    );

    // Add updated farmer products
    const newAll = [...filtered, ...updatedFarmerProducts];
    localStorage.setItem("allProducts", JSON.stringify(newAll));
    setProducts(updatedFarmerProducts);
    window.dispatchEvent(new Event("storage"));
  };

  // ✅ Add or Update Product
  const handleAddProduct = (e) => {
    e.preventDefault();

    if (!product.name || !product.qty || !product.price) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    if (!allProductOptions.includes(product.name)) {
      alert("❌ Invalid product. Choose only from declared items!");
      return;
    }

    const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];

    // 🔍 Check if the product exists for this farmer
    const existing = allProducts.find(
      (p) =>
        p.name.toLowerCase() === product.name.toLowerCase() &&
        p.farmerEmail === currentUser.email
    );

    let updatedAllProducts;
    if (existing) {
      // ✅ Update the existing one
      existing.qty += parseInt(product.qty);
      existing.price = parseFloat(product.price);
      existing.dateUpdated = new Date().toLocaleString();
      alert(`♻️ Updated ${existing.name} (now ${existing.qty} kg, ₹${existing.price}/kg)`);

      updatedAllProducts = allProducts.map((p) =>
        p.id === existing.id ? existing : p
      );
    } else {
      // ✅ Add new
      const newProduct = {
        id: Date.now(),
        name: product.name,
        qty: parseInt(product.qty),
        price: parseFloat(product.price),
        farmer: currentUser.name,
        farmerEmail: currentUser.email,
        dateAdded: new Date().toLocaleString(),
      };

      updatedAllProducts = [...allProducts, newProduct];
      alert(`✅ Added ${product.name} successfully!`);
    }

    localStorage.setItem("allProducts", JSON.stringify(updatedAllProducts));

    // Update farmer’s view
    const myProducts = updatedAllProducts.filter(
      (p) => p.farmerEmail === currentUser.email
    );
    setProducts(myProducts);
    window.dispatchEvent(new Event("storage"));

    setProduct({ name: "", qty: "", price: "" });
  };

  // ✅ Delete
  const handleDelete = (index) => {
    const updated = products.filter((_, i) => i !== index);
    saveProducts(updated);
  };

  const totalRevenue = products.reduce(
    (sum, p) => sum + p.price * p.qty,
    0
  );

  return (
    <div className="farmer-dashboard">
      <div className="dashboard-header">
        <h2>🌾 Farmer Dashboard</h2>
        <button
          className="view-orders-btn"
          onClick={() => navigate("/farmer/orders")}
        >
          📦 View Orders
        </button>
      </div>

      <p className="subtitle">Add or update your products easily.</p>

      <form className="product-form" onSubmit={handleAddProduct}>
        <div className="form-row">
          <label>Product Name</label>
          <select
            value={product.name}
            onChange={(e) =>
              setProduct({ ...product, name: e.target.value })
            }
          >
            <option value="">Select Product</option>
            {allProductOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label>Quantity (kg)</label>
          <input
            type="number"
            placeholder="e.g. 50"
            value={product.qty}
            onChange={(e) =>
              setProduct({ ...product, qty: e.target.value })
            }
          />
        </div>

        <div className="form-row">
          <label>Price per kg (₹)</label>
          <input
            type="number"
            placeholder="e.g. 30"
            value={product.price}
            onChange={(e) =>
              setProduct({ ...product, price: e.target.value })
            }
          />
        </div>

        <button type="submit" className="add-btn">
          ➕ Add / Update Product
        </button>
      </form>

      <h3 className="table-title">Your Added Products</h3>
      {products.length === 0 ? (
        <p className="no-products">No products added yet.</p>
      ) : (
        <table className="product-table">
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
            {products.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td>
                <td>{p.qty}</td>
                <td>{p.price}</td>
                <td>{p.qty * p.price}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(i)}
                  >
                    ❌ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="revenue-summary">
        <h3>Total Potential Revenue: ₹{totalRevenue}</h3>
      </div>
    </div>
  );
}
