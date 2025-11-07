import React, { useState } from 'react';
import './CheckoutModal.css';
import { checkout } from '../services/api';

function CheckoutModal({ cart, onClose, onComplete }) {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const cartItemIds = cart.items.map(item => item.id);
      const result = await checkout(cartItemIds, formData.name, formData.email);
      setReceipt(result);
    } catch (err) {
      setError(err.response?.data?.error || 'Checkout failed. Please try again.');
      console.error('Checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCloseReceipt = () => {
    setReceipt(null);
    onComplete();
  };

  if (receipt) {
    return (
      <div className="modal-overlay" onClick={handleCloseReceipt}>
        <div className="modal-content receipt-modal" onClick={(e) => e.stopPropagation()}>
          <div className="receipt-header">
            <h2>Order Confirmed! 🎉</h2>
            <button className="close-modal" onClick={handleCloseReceipt}>×</button>
          </div>
          <div className="receipt-body">
            <div className="receipt-info">
              <p><strong>Order ID:</strong> {receipt.orderId}</p>
              <p><strong>Customer:</strong> {receipt.customer.name}</p>
              <p><strong>Email:</strong> {receipt.customer.email}</p>
              <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
            </div>

            <div className="receipt-items">
              <h3>Items:</h3>
              {receipt.items.map((item, index) => (
                <div key={index} className="receipt-item">
                  <div className="receipt-item-info">
                    <span className="receipt-item-name">{item.name}</span>
                    <span className="receipt-item-qty">Qty: {item.quantity}</span>
                  </div>
                  <div className="receipt-item-price">
                    ${item.price.toFixed(2)} × {item.quantity} = ${item.itemTotal.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="receipt-total">
              <span className="receipt-total-label">Total Amount:</span>
              <span className="receipt-total-amount">${receipt.total.toFixed(2)}</span>
            </div>

            <div className="receipt-status">
              <p className="status-badge">Status: {receipt.status}</p>
            </div>

            <button className="close-receipt-btn" onClick={handleCloseReceipt}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content checkout-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Checkout</h2>
          <button className="close-modal" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {cart.items.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>${item.item_total.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Complete Order'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutModal;

