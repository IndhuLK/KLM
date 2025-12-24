import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar';
import Home from './pages/Home/Home';
import UniformPage from './pages/Uniform/UniformPage';
import FabricPage from './pages/Fabric/FabricPage';
import ShoesPage from './pages/Shoes/ShoesPage';
import SocksPage from './pages/Socks/SocksPage';
import BlogSection from './components/BlogSection'; 
import BlogDetails from './components/BlogDetails';
import Footer from './components/Footer';
import JacketsPage from './pages/Jackets/JacketsPage';
import SportsPage from './pages/SportsWear/SportsPage';
import LogIn from './components/LogIn';
import Dashboard from './components/Dashboard';
import AddBlog from './components/AddBlog';
import CustomerDashboard from './components/CustomerDashboard';
import PreviewBlog from './components/PreviewBlog';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './forms/LandingPage';
import WhatsAppFloating from './forms/WhatsAppFloating';

import EnquiryForm from './components/EnquiryForm';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import ContactUs from './pages/Contact/ContactUs';
import ScrollToTop from './components/ScrollToTop';

import { db } from './firebase/config';
import FAQ from './pages/Contact/Faq';
import BulkOrders from './components/BulkOrders';

const AppContent = () => {
  const location = useLocation();
  const adminRoutes = ['/dashboard', '/add-blog', '/preview-blog', '/form', '/admin'];
  const isAdminRoute = adminRoutes.some(route => location.pathname.startsWith(route));

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/uniforms' element={<UniformPage />} />
        <Route path='/fabric' element={<FabricPage />} />
        <Route path='/institutional-shoes' element={<ShoesPage />} />
        <Route path='/socks-and-accessories' element={<SocksPage />} />
        <Route path='/jacket-coats' element={<JacketsPage />} />
        <Route path='/sports-wear' element={<SportsPage />} />
        <Route path='/blog' element={<BlogSection isPage={true} />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/admin" element={<LogIn />} />
        <Route path="/reebok-shoe" element={<LandingPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsConditions />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/landing" element={<BulkOrders />} />
        <Route path="/contact-us" element={<ContactUs />} />


        <Route path="/add-blog" element={<ProtectedRoute ><AddBlog /></ProtectedRoute>} />
        <Route path="/edit-blog/:id" element={<ProtectedRoute><AddBlog /></ProtectedRoute>} />
        <Route path="/preview-blog" element={<ProtectedRoute><PreviewBlog /></ProtectedRoute>} />
        <Route path="/form" element={<ProtectedRoute><EnquiryForm /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/portal" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />

      </Routes>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <WhatsAppFloating />}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  )
}

export default App
