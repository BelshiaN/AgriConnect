import React, { useState, useEffect } from "react";
import ProductCard from "../pages/ProductCard";
import "./ProductList.css";

// ✅ Category images
import VegetablesImg from "../assets/categories/Vegetables.png";
import FruitsImg from "../assets/categories/Fruits.png";
import GrainsImg from "../assets/categories/Grains.png";
import PulsesImg from "../assets/categories/Pulses.png";
import NutsImg from "../assets/categories/Nuts.png";

// ✅ Product images
import Tomato from "../assets/Tomato.png";
import Potato from "../assets/Potato.png";
import Onion from "../assets/Onion.png";
import Carrot from "../assets/Carrot.png";
import Beetroot from "../assets/Beetroot.png";
import Apple from "../assets/Apple.png";
import Banana from "../assets/Banana.png";
import Mango from "../assets/Mango.png";
import Orange from "../assets/Orange.png";
import Kiwi from "../assets/Kiwi.png";
import Rice from "../assets/Rice.png";
import Wheat from "../assets/Wheat.png";
import Corn from "../assets/Corn.png";
import Oats from "../assets/Oats.png";
import Millet from "../assets/Millet.png";
import RedGram from "../assets/Red Gram.png";
import GreenGram from "../assets/Green Gram.png";
import BlackGram from "../assets/Black Gram.png";
import BengalGram from "../assets/Bengal Gram.png";
import Soyabean from "../assets/Soybean.png";
import Cashew from "../assets/Cashew.png";
import Almond from "../assets/Almond.png";
import Walnut from "../assets/Walnut.png";
import Pistachio from "../assets/Pistachio.png";
import Peanut from "../assets/Peanut.png";

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);

  const categories = [
    { name: "Vegetables", image: VegetablesImg },
    { name: "Fruits", image: FruitsImg },
    { name: "Grains", image: GrainsImg },
    { name: "Pulses", image: PulsesImg },
    { name: "Nuts", image: NutsImg },
  ];

  // ✅ Default static products
  const staticProducts = [
    { name: "Tomato", image: Tomato, qty: 40, price: 30, category: "Vegetables" },
    { name: "Potato", image: Potato, qty: 50, price: 25, category: "Vegetables" },
    { name: "Onion", image: Onion, qty: 60, price: 35, category: "Vegetables" },
    { name: "Carrot", image: Carrot, qty: 45, price: 40, category: "Vegetables" },
    { name: "Beetroot", image: Beetroot, qty: 30, price: 30, category: "Vegetables" },

    { name: "Apple", image: Apple, qty: 20, price: 120, category: "Fruits" },
    { name: "Banana", image: Banana, qty: 100, price: 50, category: "Fruits" },
    { name: "Mango", image: Mango, qty: 25, price: 100, category: "Fruits" },
    { name: "Orange", image: Orange, qty: 40, price: 90, category: "Fruits" },
    { name: "Kiwi", image: Kiwi, qty: 15, price: 150, category: "Fruits" },

    { name: "Rice", image: Rice, qty: 100, price: 60, category: "Grains" },
    { name: "Wheat", image: Wheat, qty: 90, price: 55, category: "Grains" },
    { name: "Corn", image: Corn, qty: 70, price: 45, category: "Grains" },
    { name: "Oats", image: Oats, qty: 60, price: 75, category: "Grains" },
    { name: "Millet", image: Millet, qty: 80, price: 50, category: "Grains" },

    { name: "Red Gram", image: RedGram, qty: 30, price: 100, category: "Pulses" },
    { name: "Green Gram", image: GreenGram, qty: 25, price: 90, category: "Pulses" },
    { name: "Black Gram", image: BlackGram, qty: 25, price: 95, category: "Pulses" },
    { name: "Bengal Gram", image: BengalGram, qty: 35, price: 85, category: "Pulses" },
    { name: "Soyabean", image: Soyabean, qty: 40, price: 110, category: "Pulses" },

    { name: "Cashew", image: Cashew, qty: 15, price: 800, category: "Nuts" },
    { name: "Almond", image: Almond, qty: 20, price: 900, category: "Nuts" },
    { name: "Walnut", image: Walnut, qty: 10, price: 950, category: "Nuts" },
    { name: "Pistachio", image: Pistachio, qty: 12, price: 1000, category: "Nuts" },
    { name: "Peanut", image: Peanut, qty: 60, price: 70, category: "Nuts" },
  ];

  // ✅ Load farmer-added and updated products
  useEffect(() => {
    const storedFarmerProducts =
      JSON.parse(localStorage.getItem("allProducts")) || [];

    // ✅ Merge static + farmer-added
    const combined = [...staticProducts, ...storedFarmerProducts];

    // ✅ Remove products with 0 quantity
    const availableProducts = combined.filter((p) => p.qty > 0);

    setProducts(availableProducts);
  }, []);

  // ✅ Update dynamically when stock changes (after farmer accepts)
  useEffect(() => {
    const refreshProducts = () => {
      const storedFarmerProducts =
        JSON.parse(localStorage.getItem("allProducts")) || [];
      const combined = [...staticProducts, ...storedFarmerProducts];
      const availableProducts = combined.filter((p) => p.qty > 0);
      setProducts(availableProducts);
    };

    window.addEventListener("storage", refreshProducts);
    return () => window.removeEventListener("storage", refreshProducts);
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <div className="product-list">
      {!selectedCategory ? (
        <>
          <h2>Select a Category</h2>
          <div className="category-grid">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="category-card"
                onClick={() => setSelectedCategory(cat.name)}
              >
                <img src={cat.image} alt={cat.name} className="category-img" />
                <h3>{cat.name}</h3>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="back-container">
            <button
              className="back-button"
              onClick={() => setSelectedCategory(null)}
            >
              ← Back to Categories
            </button>
          </p>
          <h2>{selectedCategory} Products</h2>
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p, index) => (
                <ProductCard key={index} p={p} />
              ))
            ) : (
              <p>No products available in this category.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
