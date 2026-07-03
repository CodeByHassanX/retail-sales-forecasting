import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <div className="mb-6">
        <h2>About RetailCast</h2>
        <p className="text-muted">Information about the forecasting model and system.</p>
      </div>

      <div className="glass card mb-6" style={{ maxWidth: '800px' }}>
        <h3 className="card-title">System Architecture</h3>
        <p className="text-muted mb-4">
          RetailCast is a full-stack application designed to provide accurate retail sales forecasting. 
          It leverages a trained XGBoost machine learning model served via a high-performance FastAPI backend.
        </p>
        <p className="text-muted">
          The frontend is built with React and Vite, featuring a premium glassmorphism design system 
          that provides an intuitive and responsive user experience across all devices.
        </p>
      </div>
      
      <div className="glass card" style={{ maxWidth: '800px' }}>
        <h3 className="card-title">Model Details</h3>
        <ul className="text-muted" style={{ paddingLeft: '1.5rem' }}>
          <li className="mb-2"><strong>Algorithm:</strong> Extreme Gradient Boosting (XGBoost) Regressor</li>
          <li className="mb-2"><strong>Target Variable:</strong> Daily Store Sales</li>
          <li className="mb-2"><strong>Features:</strong> Store info, Day of Week, Customers, Promotions, Holidays, Rolling Means, Lags</li>
          <li><strong>Deployment:</strong> Containerized via Docker</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
