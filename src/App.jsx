import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Deals from './pages/Deals';
import Compare from './pages/Compare';
import OrderTracking from './pages/OrderTracking';
import { Wishlist, OrderSuccess, Account, About } from './pages/OtherPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }) {
  const { pathname } = useLocation();
  const noFooter = ['/checkout', '/order-success'];
  return (
    <>
      <Navbar />
      <main>{children}</main>
      {!noFooter.includes(pathname) && <Footer />}
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Account />} />
            <Route path="/about" element={<About />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/track" element={<OrderTracking />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="*" element={
              <div style={{ paddingTop: 120, paddingBottom: 80, textAlign: 'center', minHeight: '100vh' }}>
                <div style={{ fontSize: 72, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 16 }}>404</div>
                <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Page Not Found</h2>
                <p style={{ color: 'var(--text2)', marginBottom: 24 }}>The page you're looking for doesn't exist.</p>
                <a href="/" className="btn btn-primary">Go Home</a>
              </div>
            } />
          </Routes>
        </Layout>
      </ShopProvider>
    </BrowserRouter>
  );
}
