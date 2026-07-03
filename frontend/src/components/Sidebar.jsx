import React from 'react';
import { NavLink } from 'react-router-dom';
import { TrendingUp, Upload, Info, Home, History } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { path: '/', name: 'Home', icon: <Home size={20} /> },
    { path: '/predict', name: 'Single Predict', icon: <TrendingUp size={20} /> },
    { path: '/upload', name: 'Upload CSV', icon: <Upload size={20} /> },
    { path: '/history', name: 'History', icon: <History size={20} /> },
    { path: '/about', name: 'About', icon: <Info size={20} /> },
  ];

  return (
    <div style={{
      width: '250px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(16px)',
      borderRight: '1px solid var(--border-color)',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.75rem', 
        marginBottom: '2.5rem',
        color: 'var(--primary-color)' 
      }}>
        <TrendingUp size={28} />
        <h2 style={{ fontSize: '1.25rem', marginBottom: 0 }}>RetailCast</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              color: isActive ? 'white' : 'var(--text-muted)',
              background: isActive ? 'var(--primary-color)' : 'transparent',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              fontWeight: 500,
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <p>Model Status:</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></div>
          <span>Online (XGBoost)</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
