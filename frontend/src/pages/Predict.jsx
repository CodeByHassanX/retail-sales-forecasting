import React, { useState } from 'react';
import PredictionForm from '../components/PredictionForm';
import PredictionCard from '../components/PredictionCard';
import apiService from '../services/api';

const Predict = () => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.predictSingle(formData);
      setPrediction(response.prediction);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during prediction.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="mb-6">
        <h2>Single Record Prediction</h2>
        <p className="text-muted">Enter store data to get an instant sales forecast.</p>
      </div>

      {error && (
        <div className="mb-6 toast error" style={{ position: 'relative', right: 'auto', bottom: 'auto', animation: 'none' }}>
          {error}
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div style={{ gridColumn: 'span 2' }}>
          <PredictionForm onSubmit={handlePredict} loading={loading} />
        </div>
        <div>
          <PredictionCard prediction={prediction} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Predict;
