import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '1.5rem',
      textAlign: 'center',
      color: 'var(--text-muted)',
      fontSize: '0.875rem',
      marginTop: 'auto',
      borderTop: '1px solid var(--border-color)'
    }}>
      <p>&copy; {new Date().getFullYear()} RetailCast. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
