import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import StocksPage from './pages/StocksPage';
import CryptoPage from './pages/CryptoPage';
import ForexPage from './pages/ForexPage';

// ❗ FIX: import the correct pages
import TradingPage from './pages/TradingPage';
import NewsPage from './pages/NewsPage';

import PortfolioPage from './pages/PortfolioPage';
import NotFound from './pages/NotFound';
import AssetDetailPage from './pages/AssetDetailPage';
import TermsPage from './pages/TermsPage';
import AboutPage from './pages/AboutPage';
import SupportPage from './pages/SupportPage';
import { ThemeProvider } from './components/ThemeContext';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/stocks" element={<StocksPage />} />
            <Route path="/crypto" element={<CryptoPage />} />
            <Route path="/forex" element={<ForexPage />} />
            {/* ✅ Correct routes */}
            <Route path="/news" element={<NewsPage />} />
            <Route path="/trading" element={<TradingPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/asset/:symbol" element={<AssetDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
