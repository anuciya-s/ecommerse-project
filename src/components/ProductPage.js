import React, { useState } from 'react';

function ProductPage({ handleAddToCart }) {
  const [products, setProducts] = useState([
    { id: 1, name: 'Jeans', price: 1200 },
    { id: 2, name: 'Sneakers', price: 2000 }
  ]);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState(null);

  const addOrUpdateProduct = () => {
    if (!name || !price) return;

    if (editingId) {
      // Update product
      setProducts(products.map(p =>
        p.id === editingId ? { ...p, name, price } : p
      ));
      setEditingId(null);
    } else {
      // Add new product
      const newProduct = {
        id: Date.now(),
        name,
        price
      };
      setProducts([...products, newProduct]);
    }

    // Clear form
    setName('');
    setPrice('');
  };

  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price);
    setEditingId(product.id);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="container">
      <h1>Simple Shopping App</h1>
      <div className="form">
        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button onClick={addOrUpdateProduct}>
          {editingId ? 'Update Product' : 'Add Product'}
        </button>
      </div>

      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id} className="product-card">
          <strong>{product.name}</strong><br />
          ₹{product.price}<br />
          <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
          <button onClick={() => editProduct(product)}>Edit</button>
          <button onClick={() => deleteProduct(product.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ProductPage; // ✅ Required default export
