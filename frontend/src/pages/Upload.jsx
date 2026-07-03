import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadForm from '../components/UploadForm';
import apiService from '../services/api';

const Upload = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.uploadCsv(file);
      setResults({
        count: response.predictions.length,
        avg: response.predictions.reduce((a,b) => a+b, 0) / response.predictions.length,
        max: Math.max(...response.predictions),
        min: Math.min(...response.predictions),
        data: response.data
      });
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during upload.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="mb-6">
        <h2>Batch Prediction Upload</h2>
        <p className="text-muted">Upload a CSV file containing store records to predict sales in bulk.</p>
      </div>

      {error && (
        <div className="mb-6 toast error" style={{ position: 'relative', right: 'auto', bottom: 'auto', animation: 'none' }}>
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <UploadForm onUpload={handleUpload} loading={loading} />
        </div>
        
        {results && (
          <div className="glass card text-center flex items-center justify-center" style={{ flexDirection: 'column', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(16, 185, 129, 0.2))', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <h3 className="card-title justify-center mb-6" style={{ color: 'var(--success)' }}>Batch Processing Complete</h3>
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="p-4" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <p className="text-muted mb-1 text-sm">Records Processed</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{results.count}</p>
              </div>
              <div className="p-4" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <p className="text-muted mb-1 text-sm">Average Predicted Sales</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>${results.avg.toFixed(2)}</p>
              </div>
              <div className="p-4" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <p className="text-muted mb-1 text-sm">Highest Prediction</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>${results.max.toFixed(2)}</p>
              </div>
              <div className="p-4" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <p className="text-muted mb-1 text-sm">Lowest Prediction</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>${results.min.toFixed(2)}</p>
              </div>
            </div>
            
            <div className="mt-6">
              <button 
                onClick={() => navigate('/dashboard', { state: { data: results.data } })}
                className="btn btn-primary"
                style={{ width: '100%', padding: '1rem' }}
              >
                Generate Full Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
