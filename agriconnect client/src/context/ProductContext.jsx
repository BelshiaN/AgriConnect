import React, { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export function useProducts() {
  return useContext(ProductContext);
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, { ...product, status: "Pending" }]);
  };

  const approveProduct = (index) => {
    setProducts((prev) =>
      prev.map((p, i) => (i === index ? { ...p, status: "Approved" } : p))
    );
  };

  const removeProduct = (index) => {
    setProducts((prev) => prev.filter((_, i) => i !== index));
  };

  const value = {
    products,
    addProduct,
    approveProduct,
    removeProduct,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}


