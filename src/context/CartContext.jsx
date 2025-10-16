import React, { createContext, useState, useEffect, useContext } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [userId, setUserId] = useState(() => localStorage.getItem("userId"));

  const [cartItems, setCartItems] = useState(() => {
    const id = localStorage.getItem("userId");
    const savedCart = id
      ? localStorage.getItem(`cart_${id}`)
      : localStorage.getItem("cart_guest");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [loading, setLoading] = useState(false);

  const loadCartForUser = (id) => {
    try {
      if (!id) {
        const guestCart = localStorage.getItem("cart_guest");
        setCartItems(guestCart ? JSON.parse(guestCart) : []);
      } else {
        const savedCart = localStorage.getItem(`cart_${id}`);
        setCartItems(savedCart ? JSON.parse(savedCart) : []);
      }
    } catch (err) {
      console.error("❌ Failed to load cart:", err);
      setCartItems([]);
    }
  };


  const saveCart = (items, id = userId) => {
    try {
      if (!id) {
        localStorage.setItem("cart_guest", JSON.stringify(items));
      } else {
        localStorage.setItem(`cart_${id}`, JSON.stringify(items));
      }
    } catch (err) {
      console.error("❌ Failed to save cart:", err);
    }
  };

  
  useEffect(() => {
    loadCartForUser(userId);
  }, [userId]);

  
  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  // Add product to cart
  const addToCart = (product, overwrite = false) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id && item.size === product.size
      );

      if (existingIndex > -1) {
        return prevItems.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                quantity: overwrite
                  ? product.quantity
                  : item.quantity + (product.quantity || 1),
              }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: product.quantity || 1 }];
    });
  };

  // Remove product from cart
  const removeFromCart = (productId, size) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === productId && item.size === size))
    );
  };

  // Update quantity
  const updateQuantity = (productId, newQuantity, size) => {
    setCartItems((prevItems) => {
      if (newQuantity < 1) {
        return prevItems.filter(
          (item) => !(item.id === productId && item.size === size)
        );
      }
      return prevItems.map((item) =>
        item.id === productId && item.size === size
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  };

  // Update size
  const updateSize = (productId, newSize) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, size: newSize } : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    if (!userId) {
      localStorage.removeItem("cart_guest");
    } else {
      localStorage.removeItem(`cart_${userId}`);
    }
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Login (merge guest + user cart)
  const login = (id) => {
    try {
      const guestCart = localStorage.getItem("cart_guest");
      const userCart = localStorage.getItem(`cart_${id}`);
      let mergedCart = [];

      if (guestCart && userCart) {
        const guestItems = JSON.parse(guestCart);
        const userItems = JSON.parse(userCart);

        mergedCart = [...userItems];
        guestItems.forEach((gItem) => {
          const index = mergedCart.findIndex(
            (uItem) => uItem.id === gItem.id && uItem.size === gItem.size
          );
          if (index > -1) {
            mergedCart[index].quantity += gItem.quantity;
          } else {
            mergedCart.push(gItem);
          }
        });
      } else if (guestCart) {
        mergedCart = JSON.parse(guestCart);
      } else if (userCart) {
        mergedCart = JSON.parse(userCart);
      }

      localStorage.setItem(`cart_${id}`, JSON.stringify(mergedCart));
      localStorage.removeItem("cart_guest");
      localStorage.setItem("userId", id);

      setUserId(id);
      setCartItems(mergedCart);
    } catch (err) {
      console.error("❌ Failed to login and merge cart:", err);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("userId");
    if (userId) localStorage.removeItem(`cart_${userId}`);
    setUserId(null);
    const guestCart = localStorage.getItem("cart_guest");
    setCartItems(guestCart ? JSON.parse(guestCart) : []);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateSize,
        clearCart,
        cartCount,
        userId,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
