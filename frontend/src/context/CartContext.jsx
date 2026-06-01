import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const getStorageKey = () => user ? `movie_cart_${user.id}` : 'movie_cart_guest';

  const [cartItems, setCartItems] = useState(() => {
    // We start with empty array, useEffect will load it once we know the user
    return [];
  });

  // Load cart when user changes
  useEffect(() => {
    const saved = localStorage.getItem(getStorageKey());
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
  }, [user?.id]);

  // Save cart when items change
  useEffect(() => {
    localStorage.setItem(getStorageKey(), JSON.stringify(cartItems));
  }, [cartItems, user?.id]);

  const addToCart = (movie, type) => {
    // Check if already in cart
    const exists = cartItems.find(item => item.movie.id === movie.id && item.type === type);
    if (exists) return;

    setCartItems(prev => [...prev, {
      id: `${movie.id}-${type}`,
      movie,
      type, // 'RENT' or 'BUY'
      price: type === 'RENT' ? movie.rentalPrice : movie.price
    }]);
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getCartTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
