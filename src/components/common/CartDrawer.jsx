import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import './CartDrawer.css';

export default function CartDrawer() {
  const { items, totalItems, totalPrice, removeItem, updateQty, clearCart, drawerOpen, setDrawerOpen } = useCart();

  const whatsappOrder = () => {
    if (items.length === 0) return;
    const lines = items.map(i => `• ${i.name} x${i.qty} — GHS ${(i.price * i.qty).toFixed(0)}`).join('\n');
    const text = `Hello! I'd like to place an order:\n\n${lines}\n\n*Total: GHS ${totalPrice.toFixed(0)}*\n\nName: \nPickup/Delivery: \nAddress (if delivery):`;
    window.open(`https://wa.me/233558868522?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      <div className={`cart-drawer ${drawerOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <div>
            <h3 className="cart-title">Your Order</h3>
            <p className="cart-count">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
          </div>
          <button className="cart-close" onClick={() => setDrawerOpen(false)}>
            <i className="fas fa-times" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <i className="fas fa-shopping-bag" />
            <p>Your cart is empty</p>
            <Link
              to="/menu"
              className="btn btn-amber"
              onClick={() => setDrawerOpen(false)}
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-price">GHS {item.price}</span>
                  </div>
                  <div className="cart-item-controls">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="qty-btn">
                      <i className="fas fa-minus" />
                    </button>
                    <span className="qty-value">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="qty-btn">
                      <i className="fas fa-plus" />
                    </button>
                    <button onClick={() => removeItem(item.id)} className="remove-btn">
                      <i className="fas fa-trash" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span className="cart-total-amount">GHS {totalPrice.toFixed(0)}</span>
              </div>

              <button className="btn btn-amber cart-order-btn" onClick={whatsappOrder}>
                <i className="fab fa-whatsapp" /> Order via WhatsApp
              </button>

              <Link
                to="/order"
                className="btn btn-outline cart-checkout-btn"
                onClick={() => setDrawerOpen(false)}
              >
                Review Full Order
              </Link>

              <button className="cart-clear" onClick={clearCart}>
                <i className="fas fa-trash" /> Clear cart
              </button>
            </div>
          </>
        )}
      </div>

      {drawerOpen && (
        <div className="cart-overlay" onClick={() => setDrawerOpen(false)} />
      )}
    </>
  );
}
