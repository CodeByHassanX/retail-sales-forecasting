import React, { useState, useEffect } from 'react';
import apiService from '../services/api';
import Loader from '../components/Loader';
import { History as HistoryIcon, TrendingUp, Upload } from 'lucide-react';

const History = () => {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await apiService.getHistory();
        setLogs(data);
      } catch (err) {
        setError('Failed to fetch prediction history.');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <Loader fullScreen />;

  const formatCurrency = (val) => {
    return '$' + Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="page-container">
      <div className="mb-6">
        <h2><HistoryIcon className="inline-block mr-2" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} /> Prediction History</h2>
        <p className="text-muted">A log of all single and batch predictions processed by the system.</p>
      </div>

      {error ? (
        <div className="toast error" style={{ position: 'relative', right: 'auto', bottom: 'auto', animation: 'none' }}>
          {error}
        </div>
      ) : (
        <div className="glass" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Date</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Type</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Details</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Predicted Sales</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No predictions found in history.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>{formatDate(log.timestamp)}</td>
                    <td style={{ padding: '1rem' }}>
                      <div className="flex items-center gap-2">
                        {log.prediction_type === 'single' ? (
                          <span style={{ color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <TrendingUp size={16} /> Single
                          </span>
                        ) : (
                          <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Upload size={16} /> Batch
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      {log.prediction_type === 'single' ? (
                        <>Store: {log.store_id} | Customers: {log.customers}</>
                      ) : (
                        <>Records Processed: {log.batch_count}</>
                      )}
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 600 }}>
                      {formatCurrency(log.predicted_sales)}
                      {log.prediction_type !== 'single' && <span className="text-muted text-sm ml-2" style={{ fontWeight: 'normal', fontSize: '0.8rem', marginLeft: '4px' }}> (Avg)</span>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default History;
