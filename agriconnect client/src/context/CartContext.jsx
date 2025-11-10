// 📂 src/context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // 🛒 Add to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.name === product.name);
      if (exists) {
        return prev.map((p) =>
          p.name === product.name ? { ...p, qty: p.qty + 1 } : p
        );
      } else {
        return [...prev, { ...product, qty: 1 }];
      }
    });
  };

  // ❌ Remove from cart
  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((p) => p.name !== name));
  };

  // 💳 Checkout (save to soldProducts)
  const checkout = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const soldProducts = JSON.parse(localStorage.getItem("soldProducts")) || [];
    const updated = [
      ...soldProducts,
      ...cart.map((item) => ({
        name: item.name,
        price: item.price,
        qtySold: item.qty,
      })),
    ];

    localStorage.setItem("soldProducts", JSON.stringify(updated));
    alert("Purchase successful!");
    setCart([]);
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, checkout }}>
      {children}
    </CartContext.Provider>
  );
}
