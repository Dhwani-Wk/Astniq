import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import Technologies from './pages/Technologies';
import Footer from './components/Footer';
import { CustomColorBends } from './components/ThemeAnimations';

function App() {
  return (
    <Router>
      <CustomColorBends />

      {/* Main Content Wrapper (Made background transparent to show Color Bends) */}
      <div className="min-h-screen font-sans bg-transparent text-slate-900 selection:bg-yellow-300 overflow-x-hidden relative">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/technologies" element={<Technologies />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
