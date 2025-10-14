import React from 'react';

function CartPage({ cartItems, removeFromCart }) {
  return (
    <div className="container">
      <h1>Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} className="product-card">
            <strong>{item.name}</strong><br />
            ₹{item.price}<br />
            <button onClick={() => removeFromCart(index)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}

export default CartPage;
