import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar      from './components/common/Navbar';
import CartDrawer  from './components/common/CartDrawer';
import Footer      from './components/common/Footer';
import { Toast }   from './components/common/Toast';
import Home            from './pages/Home';
import MenuPage        from './pages/MenuPage';
import ReservationPage from './pages/ReservationPage';
import AboutPage       from './pages/AboutPage';
import GalleryPage     from './pages/GalleryPage';
import { PromotionsPage } from './pages/PromotionsPage';
import ContactPage     from './pages/ContactPage';
import OrderPage       from './pages/OrderPage';
import AdminPage       from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

const HIDE_CHROME = ['/admin'];

export default function App() {
  const location = useLocation();
  const hideChrome = HIDE_CHROME.includes(location.pathname);

  return (
    <CartProvider>
      <ScrollToTop />
      {!hideChrome && <Navbar />}
      <CartDrawer />
      <Toast />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/menu"        element={<MenuPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/about"       element={<AboutPage />} />
        <Route path="/gallery"     element={<GalleryPage />} />
        <Route path="/promotions"  element={<PromotionsPage />} />
        <Route path="/contact"     element={<ContactPage />} />
        <Route path="/order"       element={<OrderPage />} />
        <Route path="/admin"       element={<AdminPage />} />
        <Route path="*"            element={<Home />} />
      </Routes>
      {!hideChrome && <Footer />}
    </CartProvider>
  );
}
