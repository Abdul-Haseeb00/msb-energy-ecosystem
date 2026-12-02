import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './authContext';
import {
  getCart,
  addToCartAPI,
  updateCartItemAPI,
  removeCartItemAPI,
  syncGuestCartAPI
} from '../API/cartAPI';
import API from '../API/axiosInstance';

const CartContext = createContext();

const generateTempId = () => `temp_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`;

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Refresh access token helper
  const refreshAccessToken = useCallback(async () => {
    // This is a simplified version; you might want to use a shared function from authContext
    await API.post('/auth/refresh-token', {}, { withCredentials: true });
  }, []);

  // Load cart (guest or authenticated)
  const loadCart = async () => {
    setLoading(true);
    if (isAuthenticated && user) {
      try {
        const data = await getCart();
        setCartItems(data.cart || []);
      } catch (err) {
        console.error('Failed to load cart from server', err);
        setCartItems([]);
      }
    } else {
      const localCart = localStorage.getItem('guestCart');
      if (localCart) {
        setCartItems(JSON.parse(localCart));
      } else {
        setCartItems([]);
      }
    }
    setLoading(false);
  };

  // Add to cart – now includes capacityKg
  const addToCart = async (product, quantity = 1, orderType = 'purchase') => {
    const performAdd = async () => {
      const data = await addToCartAPI(product._id, quantity, orderType, product.capacityKg);
      setCartItems(data.cart);
    };

    if (isAuthenticated && user) {
      try {
        await performAdd();
      } catch (err) {
        if (err.response?.status === 401) {
          try {
            await refreshAccessToken();
            await performAdd();
          } catch (refreshErr) {
            console.error('Refresh failed, logging out');
            await logout();
            window.location.href = '/login';
          }
        } else {
          console.error('Add to cart failed', err);
        }
      }
    } else {
      // Guest mode
      const existingIndex = cartItems.findIndex(
        item => item.productId === product._id && item.orderType === orderType
      );
      let newItems = [...cartItems];
      if (existingIndex > -1) {
        newItems[existingIndex].quantity += quantity;
      } else {
        newItems.push({
          _id: generateTempId(),
          productId: product._id,
          name: product.name,
          price: product.cylinderPrice,
          image: product.images?.[0] || '',
          quantity,
          orderType,
          capacityKg: product.capacityKg,   // ✅ guest mode now includes capacity
        });
      }
      localStorage.setItem('guestCart', JSON.stringify(newItems));
      setCartItems(newItems);
    }
  };

  // Update quantity
  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    if (isAuthenticated && user) {
      try {
        await updateCartItemAPI(itemId, newQuantity);
        const data = await getCart();
        setCartItems(data.cart);
      } catch (err) {
        console.error('Update failed', err);
      }
    } else {
      const newItems = cartItems.map(item =>
        item._id === itemId ? { ...item, quantity: newQuantity } : item
      );
      localStorage.setItem('guestCart', JSON.stringify(newItems));
      setCartItems(newItems);
    }
  };

  // Remove item
  const removeItem = async (itemId) => {
    if (isAuthenticated && user) {
      try {
        await removeCartItemAPI(itemId);
        const data = await getCart();
        setCartItems(data.cart);
      } catch (err) {
        console.error('Remove failed', err);
      }
    } else {
      const newItems = cartItems.filter(item => item._id !== itemId);
      localStorage.setItem('guestCart', JSON.stringify(newItems));
      setCartItems(newItems);
    }
  };

  // Sync guest cart after login
  const syncGuestCartAfterLogin = async () => {
    const guestCartRaw = localStorage.getItem('guestCart');
    if (guestCartRaw && isAuthenticated && user) {
      const guestItems = JSON.parse(guestCartRaw);
      if (guestItems.length) {
        try {
          // Ensure guest items include capacityKg when syncing
          await syncGuestCartAPI(guestItems);
          localStorage.removeItem('guestCart');
          await loadCart();
        } catch (err) {
          console.error('Sync failed', err);
        }
      }
    }
  };

  useEffect(() => {
    loadCart();
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (isAuthenticated && user) {
      syncGuestCartAfterLogin();
    }
  }, [isAuthenticated, user]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        addToCart,
        updateQuantity,
        removeItem,
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);