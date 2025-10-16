// src/context/LikedProductsContext.jsx
import { createContext, useState, useEffect } from "react";

export const LikedProductsContext = createContext();

export const LikedProductsProvider = ({ children }) => {
  const [likedProducts, setLikedProducts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("likedProducts") || "[]");
    setLikedProducts(saved);
  }, []);

  const toggleLike = (product) => {
    setLikedProducts((prev) => {
      let updated;
      if (prev.find((p) => p.id === product.id)) {
        updated = prev.filter((p) => p.id !== product.id);
      } else {
        updated = [...prev, product];
      }
      localStorage.setItem("likedProducts", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <LikedProductsContext.Provider value={{ likedProducts, toggleLike }}>
      {children}
    </LikedProductsContext.Provider>
  );
};
