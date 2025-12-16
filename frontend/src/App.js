import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ChatBot from './components/ChatBot';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import CategoryPage from './pages/CategoryPage';
import BlogPage from './pages/BlogPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <CartProvider>
      <div className="App min-h-screen bg-[#0a0a0a]">
        <BrowserRouter>
          <Header />
          <CartDrawer />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/hommes/:category" element={<CategoryPage />} />
              <Route path="/femmes/:category" element={<CategoryPage />} />
              <Route path="/categorie/:category" element={<CategoryPage />} />
              <Route path="/blog/:category" element={<BlogPage />} />
              <Route path="/about/:section" element={<AboutPage />} />
              {/* Fallback routes */}
              <Route path="/nouveautes" element={<HomePage />} />
              <Route path="/mentions-legales" element={<HomePage />} />
              <Route path="/cgv" element={<HomePage />} />
              <Route path="/confidentialite" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <ChatBot />
        </BrowserRouter>
      </div>
    </CartProvider>
  );
}

export default App;
