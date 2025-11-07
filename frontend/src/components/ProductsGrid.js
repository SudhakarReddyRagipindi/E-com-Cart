import React from 'react';
import './ProductsGrid.css';

function ProductsGrid({ products, onAddToCart }) {
  const handleAddToCart = (productId) => {
    onAddToCart(productId, 1);
  };

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No products available</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div className="product-image-container">
            <img 
              src={product.image || 'https://via.placeholder.com/300'} 
              alt={product.name}
              className="product-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300?text=No+Image';
              }}
            />
            <div className="product-overlay">
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(product.id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
          <div className="product-info">
            <h3 className="product-name">{product.name}</h3>
            {product.description && (
              <p className="product-description">{product.description}</p>
            )}
            <div className="product-footer">
              <span className="product-price">${product.price.toFixed(2)}</span>
              {product.category && (
                <span className="product-category">{product.category}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductsGrid;

