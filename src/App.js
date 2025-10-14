import React, { useState } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './components/Login';
import ProductPage from './components/ProductPage';
import CartPage from './components/CartPage';
import './App.css';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
  };

  return (
    <>
      {isLoggedIn && (
        <nav style={{ margin: '10px' }}>
          <Link to="/products" style={{ marginRight: '15px' }}>Products</Link>
          <Link to="/cart">Cart ({cartItems.length})</Link>
        </nav>
      )}
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/products" /> : <Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/products" element={isLoggedIn ? <ProductPage handleAddToCart={handleAddToCart} /> : <Navigate to="/" />} />
        <Route path="/cart" element={isLoggedIn ? <CartPage cartItems={cartItems} removeFromCart={removeFromCart} /> : <Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
