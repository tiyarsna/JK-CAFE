import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Feedback from './pages/Feedback';
import Contact from './pages/Contact';
import About from './pages/About';
import QRCodePage from './pages/QRCodePage';

function App() {
  return (
    <Router>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1a0a00',
            color: '#fff',
            borderRadius: '50px',
            padding: '12px 24px',
            fontSize: '0.95rem'
          },
          success: {
            iconTheme: { primary: '#fbbf24', secondary: '#1a0a00' }
          }
        }}
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/qr" element={<QRCodePage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
