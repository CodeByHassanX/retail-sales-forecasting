import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Upload, Activity } from 'lucide-react';

const Home = () => {
  return (
    <div className="page-container flex" style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 150px)' }}>
      
      <div style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(16, 185, 129, 0.1))',
        padding: '3rem',
        borderRadius: '24px',
        textAlign: 'center',
        maxWidth: '800px',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
      }}>
        <div className="flex justify-center mb-6">
          <div style={{ background: 'var(--primary-color)', padding: '1rem', borderRadius: '16px' }}>
            <TrendingUp size={48} color="white" />
          </div>
        </div>
        
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Intelligent Retail Forecasting
        </h1>
        
        <p className="text-muted mb-6" style={{ fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Leverage our advanced XGBoost machine learning model to accurately predict sales, optimize inventory, and boost your retail performance.
        </p>

        <div className="flex justify-center gap-4">
          <Link to="/predict" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
            Try Single Prediction
          </Link>
          <Link to="/upload" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
            Upload CSV
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-6 w-full max-w-4xl" style={{ marginTop: '4rem' }}>
        <div className="glass card text-center">
          <div className="flex justify-center mb-4"><Activity size={32} color="var(--primary-color)" /></div>
          <h3 className="card-title justify-center">Real-time Inference</h3>
          <p className="text-muted text-sm">Get instant predictions using our highly optimized FastAPI backend.</p>
        </div>
        <div className="glass card text-center">
          <div className="flex justify-center mb-4"><Upload size={32} color="var(--success)" /></div>
          <h3 className="card-title justify-center">Batch Processing</h3>
          <p className="text-muted text-sm">Upload CSV files to process thousands of store records simultaneously.</p>
        </div>
        <div className="glass card text-center">
          <div className="flex justify-center mb-4"><TrendingUp size={32} color="var(--warning)" /></div>
          <h3 className="card-title justify-center">Interactive Analytics</h3>
          <p className="text-muted text-sm">Visualize actual vs predicted sales with responsive beautiful charts.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
