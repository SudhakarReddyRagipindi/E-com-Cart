import React, { useState, useEffect } from 'react';
import './App.css';
import ProductsGrid from './components/ProductsGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import { getProducts, getCart, addToCart, removeFromCart } from './services/api';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (err) {
      console.error('Error loading cart:', err);
    }
  };

  const handleAddToCart = async (productId, qty = 1) => {
    try {
      await addToCart(productId, qty);
      await loadCart();
    } catch (err) {
      alert('Failed to add item to cart. Please try again.');
      console.error('Error adding to cart:', err);
    }
  };

  const handleRemoveFromCart = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await loadCart();
    } catch (err) {
      alert('Failed to remove item from cart. Please try again.');
      console.error('Error removing from cart:', err);
    }
  };

  const handleUpdateQuantity = async (itemId, newQty) => {
    if (newQty < 1) {
      handleRemoveFromCart(itemId);
      return;
    }
    // For simplicity, we'll remove and re-add with new quantity
    try {
      await removeFromCart(itemId);
      const item = cart.items.find(i => i.id === itemId);
      if (item) {
        await addToCart(item.product_id, newQty);
        await loadCart();
      }
    } catch (err) {
      alert('Failed to update quantity. Please try again.');
      console.error('Error updating quantity:', err);
    }
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setShowCheckout(true);
  };

  const handleCheckoutComplete = () => {
    setShowCheckout(false);
    setShowCart(false);
    loadCart();
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1 className="logo">🛒 Vibe Commerce</h1>
          <button 
            className="cart-button" 
            onClick={() => setShowCart(!showCart)}
          >
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Cart</span>
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {error && (
            <div className="error-banner">
              {error}
              <button onClick={loadProducts}>Retry</button>
            </div>
          )}

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading products...</p>
            </div>
          ) : (
            <>
              <h2 className="section-title">Products</h2>
              <ProductsGrid 
                products={products} 
                onAddToCart={handleAddToCart}
              />
            </>
          )}
        </div>
      </main>

      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onRemove={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
          onCheckout={handleCheckout}
        />
      )}

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onComplete={handleCheckoutComplete}
        />
      )}
    </div>
  );
}

export default App;

