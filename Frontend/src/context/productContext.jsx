import React, { createContext, useState, useEffect } from 'react';
import API from '../API/axiosInstance';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
  const res = await API.get('/product/products');
       if (res.data.success) {
          setProducts(res.data.data); 
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []); // Runs ONLY ONCE when the app starts

  return (
    <ProductContext.Provider value={{ products, loading }}>
      {children}
    </ProductContext.Provider>
  );
};