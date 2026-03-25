import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { restaurantInfo } from '../data/index';
import './OrderPage.css';

export default function OrderPage() {
  const { items, totalPrice, totalItems, updateQty, removeItem, clearCart } = useCart();
  const [orderType, setOrderType] = useState('pickup');
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' });
  const [placed, setPlaced] = useState(false);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const placeOrder = () => {
    if (!form.name || !form.phone) return;
    const lines = items.map(i => `• ${i.name} x${i.qty} — GHS ${(i.price * i.qty).toFixed(0)}`).join('\n');
    const text = `🍽️ *New Order — The Eva Experience*\n\n${lines}\n\n*Total: GHS ${totalPrice.toFixed(0)}*\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Type:* ${orderType === 'pickup' ? 'Pickup' : 'Delivery'}\n${orderType === 'delivery' ? `*Address:* ${form.address}\n` : ''}\n${form.notes ? `*Notes:* ${form.notes}` : ''}`;
    window.open(`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setPlaced(true);
    clearCart();
  };

  if (placed) return (
    <div className="order-page">
      <div className="page-hero"><div className="container"><span className="section-label">Order Placed</span><h1 className="section-title" style={{ color: 'var(--white)' }}>Thank <em>You!</em></h1></div></div>
      <div className="container order-success">
        <div className="success-card">
          <div className="success-icon"><i className="fas fa-check" /></div>
          <h2>Order Sent Successfully!</h2>
          <p>Your order has been sent via WhatsApp. Our team will confirm and provide an estimated time shortly.</p>
          <div className="success-actions">
            <Link to="/menu" className="btn btn-amber"><i className="fas fa-utensils" /> Back to Menu</Link>
            <a href={`tel:${restaurantInfo.phone}`} className="btn btn-outline"><i className="fas fa-phone" /> Call Us</a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="order-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Your Order</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Review &amp; <em>Checkout</em></h1>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="container order-empty">
          <i className="fas fa-shopping-bag" />
          <p>Your cart is empty</p>
          <Link to="/menu" className="btn btn-amber"><i className="fas fa-utensils" /> Browse Menu</Link>
        </div>
      ) : (
        <div className="container order-layout">
          {/* Items */}
          <div className="order-items-col">
            <h3 className="order-col-title">Your Items ({totalItems})</h3>
            <div className="order-items-list">
              {items.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} className="order-item-img" />
                  <div className="order-item-info">
                    <span className="order-item-name">{item.name}</span>
                    <span className="order-item-cat">{item.category}</span>
                  </div>
                  <div className="order-item-controls">
                    <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}><i className="fas fa-minus" /></button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}><i className="fas fa-plus" /></button>
                  </div>
                  <span className="order-item-price">GHS {(item.price * item.qty).toFixed(0)}</span>
                  <button className="order-remove" onClick={() => removeItem(item.id)}><i className="fas fa-times" /></button>
                </div>
              ))}
            </div>
            <div className="order-total-row">
              <span>Subtotal</span>
              <span className="order-total-val">GHS {totalPrice.toFixed(0)}</span>
            </div>
          </div>

          {/* Checkout form */}
          <div className="order-checkout-col">
            <h3 className="order-col-title">Order Details</h3>

            <div className="order-type-toggle">
              <button className={`ott-btn${orderType === 'pickup' ? ' active' : ''}`} onClick={() => setOrderType('pickup')}>
                <i className="fas fa-store" /> Pickup
              </button>
              <button className={`ott-btn${orderType === 'delivery' ? ' active' : ''}`} onClick={() => setOrderType('delivery')}>
                <i className="fas fa-motorcycle" /> Delivery
              </button>
            </div>

            <div className="order-form">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input name="name" value={form.name} onChange={onChange} placeholder="Your name" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input name="phone" value={form.phone} onChange={onChange} placeholder="+233 XX XXX XXXX" className="form-input" required />
              </div>
              {orderType === 'delivery' && (
                <div className="form-group">
                  <label className="form-label">Delivery Address *</label>
                  <textarea name="address" value={form.address} onChange={onChange} rows={3} placeholder="Full delivery address, area, landmark..." className="form-textarea" />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Special Notes</label>
                <textarea name="notes" value={form.notes} onChange={onChange} rows={3} placeholder="Allergies, special requests..." className="form-textarea" />
              </div>
              <button
                className="btn btn-amber order-place-btn"
                onClick={placeOrder}
                disabled={!form.name || !form.phone}
              >
                <i className="fab fa-whatsapp" /> Place Order via WhatsApp
              </button>
              <p style={{ fontSize: 12, color: 'var(--text-faint)', textAlign: 'center', marginTop: 8 }}>
                Your order will be confirmed by our team via WhatsApp
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
