import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

function ProductList() {
  return (
    <div className="container">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="card">
            <h3>{product.name}</h3>
            <p className="category">{product.category}</p>
            <p className="price">₹{product.price}</p>
            <Link to={`/products/${product.id}`} className="btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
