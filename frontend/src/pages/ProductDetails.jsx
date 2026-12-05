import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <h2>Product Not Found!</h2>
        <p>The product with ID "{id}" does not exist.</p>
        <button onClick={() => navigate('/')} className="btn">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="details-card">
        <span className="badge">{product.category}</span>
        <h1>{product.name}</h1>
        <h2 className="price">₹{product.price}</h2>
        <p className="description">{product.description}</p>
        <button onClick={() => navigate('/')} className="btn back-btn">
          ← Back to All Products
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
