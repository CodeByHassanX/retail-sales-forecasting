import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Predict from './pages/Predict';
import Upload from './pages/Upload';
import About from './pages/About';
import History from './pages/History';

const AppContent = () => {
  const location = useLocation();
  
  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Home';
      case '/dashboard': return 'Dashboard Overview';
      case '/predict': return 'Single Prediction';
      case '/upload': return 'Batch Upload';
      case '/history': return 'Prediction History';
      case '/about': return 'About RetailCast';
      default: return 'RetailCast';
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar title={getPageTitle(location.pathname)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/predict" element={<Predict />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/history" element={<History />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
