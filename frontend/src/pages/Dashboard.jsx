import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import apiService from '../services/api';
import Loader from '../components/Loader';
import { DollarSign, ShoppingCart, Store, AlertCircle, Upload, Download } from 'lucide-react';

const Dashboard = () => {
  const location = useLocation();
  const uploadedData = location.state?.data;
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [health, setHealth] = useState(null);
  
  const [metrics, setMetrics] = useState({ totalStores: 0, avgCustomers: 0, totalSales: 0 });
  const [chartData, setChartData] = useState([]);
  const [topStoresData, setTopStoresData] = useState([]);

  useEffect(() => {
    const initDashboard = async () => {
      try {
        const healthData = await apiService.checkHealth();
        // healthData.feature_importance contains model features
        setHealth(healthData);
        
        if (uploadedData && uploadedData.length > 0) {
          const stores = new Set(uploadedData.map(d => d.Store));
          const totalCust = uploadedData.reduce((sum, d) => sum + (Number(d.Customers) || 0), 0);
          const totalSales = uploadedData.reduce((sum, d) => sum + (Number(d.Predicted_Sales) || 0), 0);
          
          setMetrics({
            totalStores: stores.size,
            avgCustomers: Math.round(totalCust / uploadedData.length),
            totalSales: totalSales
          });

          // Line Chart Data
          if (uploadedData[0].Date) {
            const dateGroups = {};
            uploadedData.forEach(d => {
              if (!dateGroups[d.Date]) dateGroups[d.Date] = { actual: 0, predicted: 0 };
              dateGroups[d.Date].predicted += Number(d.Predicted_Sales) || 0;
              dateGroups[d.Date].actual += Number(d.Sales) || 0;
            });
            const cData = Object.keys(dateGroups).sort().map(date => ({
              name: String(date).split('T')[0],
              predicted: dateGroups[date].predicted,
              actual: dateGroups[date].actual > 0 ? dateGroups[date].actual : undefined
            }));
            setChartData(cData.slice(0, 50));
          } else {
            const cData = uploadedData.slice(0, 50).map((d, i) => ({
              name: `Row ${i+1}`, predicted: d.Predicted_Sales, actual: d.Sales || undefined
            }));
            setChartData(cData);
          }

          // Top Stores Chart Data
          const storeGroups = {};
          uploadedData.forEach(d => {
            if (!storeGroups[d.Store]) storeGroups[d.Store] = 0;
            storeGroups[d.Store] += Number(d.Predicted_Sales) || 0;
          });
          const topStores = Object.keys(storeGroups)
            .map(store => ({ name: `Store ${store}`, sales: storeGroups[store] }))
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 10);
          setTopStoresData(topStores);
        }
      } catch (err) {
        setError('Unable to connect to backend services.');
      } finally {
        setLoading(false);
      }
    };
    initDashboard();
  }, [uploadedData]);

  const handleDownload = () => {
    if (!uploadedData) return;
    const header = Object.keys(uploadedData[0]).join(',');
    const rows = uploadedData.map(obj => Object.values(obj).map(v => `"${v}"`).join(',')).join('\n');
    const csvContent = "data:text/csv;charset=utf-8," + header + '\n' + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "prediction_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <Loader fullScreen />;

  if (!uploadedData) {
    return (
      <div className="page-container flex" style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div className="glass card text-center" style={{ maxWidth: '500px', padding: '3rem' }}>
          <div className="flex justify-center mb-6"><Upload size={48} color="var(--primary-color)" /></div>
          <h2 style={{ marginBottom: '1rem' }}>No Data Available</h2>
          <p className="text-muted mb-6">Please upload a CSV file to generate your custom sales forecasting dashboard.</p>
          <Link to="/upload" className="btn btn-primary" style={{ textDecoration: 'none' }}>Go to Upload</Link>
        </div>
      </div>
    );
  }

  const formatCurrency = (val) => {
    if (val >= 1000000) return '$' + (val / 1000000).toFixed(2) + 'M';
    if (val >= 1000) return '$' + (val / 1000).toFixed(1) + 'k';
    return '$' + val.toFixed(0);
  };

  return (
    <div className="page-container">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>Your Custom Dashboard</h2>
          <p className="text-muted">Generated from your uploaded batch data.</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleDownload} className="btn btn-secondary flex items-center gap-2">
            <Download size={18} /> Download CSV
          </button>
          {error ? (
            <div className="flex items-center gap-2" style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem 1rem', borderRadius: '8px' }}>
              <AlertCircle size={20} /><span>Backend Offline</span>
            </div>
          ) : (
            <div className="flex items-center gap-2" style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></div>
              <span>API Online</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="glass card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="card-title mb-0">Total Stores</h3>
            <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '8px' }}><Store size={20} color="var(--primary-color)" /></div>
          </div>
          <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>{metrics.totalStores}</p>
        </div>
        <div className="glass card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="card-title mb-0">Avg Customers/Day</h3>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.5rem', borderRadius: '8px' }}><ShoppingCart size={20} color="var(--success)" /></div>
          </div>
          <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>{metrics.avgCustomers}</p>
        </div>
        <div className="glass card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="card-title mb-0">Total Predicted Sales</h3>
            <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '0.5rem', borderRadius: '8px' }}><DollarSign size={20} color="var(--warning)" /></div>
          </div>
          <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>{formatCurrency(metrics.totalSales)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 mb-6">
        <div className="glass card" style={{ height: '350px' }}>
          <h3 className="card-title text-muted mb-4">Predicted Sales Trend</h3>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: '1px solid var(--border-color)', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
              <Line type="monotone" dataKey="actual" stroke="#94a3b8" strokeWidth={2} dot={false} name="Actual (if known)" />
              <Line type="monotone" dataKey="predicted" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 4 }} name="Predicted Sales" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass card" style={{ height: '350px' }}>
          <h3 className="card-title text-muted mb-4">Top 10 Stores by Predicted Sales</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={topStoresData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
              <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff' }} />
              <Bar dataKey="sales" fill="var(--success)" radius={[0, 4, 4, 0]} name="Predicted Sales" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass card" style={{ height: '350px' }}>
          <h3 className="card-title text-muted mb-4">Model Feature Importance</h3>
          {health?.feature_importance?.length > 0 ? (
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={health.feature_importance.sort((a,b) => b.importance - a.importance).slice(0, 10)} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="feature" type="category" stroke="#94a3b8" width={100} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="importance" fill="var(--warning)" radius={[0, 4, 4, 0]} name="Importance" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-muted">No feature importance data available</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
