import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';

const PredictionCard = ({ prediction, loading }) => {
  if (loading) {
    return (
      <div className="glass card flex items-center justify-center" style={{ minHeight: '150px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (prediction === null) {
    return (
      <div className="glass card flex items-center justify-center text-muted" style={{ minHeight: '150px' }}>
        <p>No prediction made yet.</p>
      </div>
    );
  }

  return (
    <div className="glass card" style={{
      background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(99, 102, 241, 0.2))',
      border: '1px solid rgba(99, 102, 241, 0.3)'
    }}>
      <h3 className="card-title text-muted mb-4"><TrendingUp size={20} /> Prediction Result</h3>
      <div className="flex items-center gap-4">
        <div style={{
          background: 'rgba(99, 102, 241, 0.2)',
          padding: '1rem',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <DollarSign size={32} color="var(--primary-color)" />
        </div>
        <div>
          <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>Estimated Sales</p>
          <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white', lineHeight: 1 }}>
            ${prediction.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;
