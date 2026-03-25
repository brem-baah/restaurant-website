// Toast.jsx
import { useCart } from '../../context/CartContext';
import './Toast.css';

export function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className={`toast toast--${toast.type}`}>
      <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}`} />
      {toast.message}
    </div>
  );
}
