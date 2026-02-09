import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/ui/LoadingSpinner';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Admin from './pages/Admin';
import ScrollToTop from './ScrollToTop'; // Import the ScrollToTop component
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';
import SpeedDialFab from './components/SpeedDialFab';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <AnimatePresence mode="wait">
      <ScrollToTop /> {/* Add ScrollToTop here */}
      <Routes>
        {/* Public routes with Layout (header/footer) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="contact" element={<Contact />} />
          <Route path="PrivacyPolicy" element={<PrivacyPolicy />}/>
          <Route path="termsandcontions" element={<TermsAndConditions/>}/>
          <Route path="*" element={<NotFound />} />
        </Route>
        
        {/* Admin routes without Layout (full-screen) */}
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

            {/* Always-on floating button */}
            <SpeedDialFab/>
    </AnimatePresence>
  );
};

export default App;
