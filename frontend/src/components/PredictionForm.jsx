import React, { useState } from 'react';

const PredictionForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    Store: 1,
    DayOfWeek: 1,
    Customers: 500,
    Open: 1,
    Promo: 1,
    SchoolHoliday: 0,
    Year: 2024,
    Month: 1,
    Day: 1,
    Weekday: 1,
    Week_of_Year: 1,
    Quarter: 1,
    ISWeekend: 0,
    Sales_Lag_1: 4000,
    Sales_Lag_7: 4200,
    Sales_Lag_30: 4500,
    Rolling_Mean_7: 4100,
    Rolling_Mean_30: 4300,
    Rolling_STD_7: 200,
    Rolling_STD_30: 250,
    StateHoliday_0: 1,
    StateHoliday_a: 0
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="glass card">
      <h3 className="card-title">Enter Sales Data</h3>
      <div className="grid grid-cols-4 mb-6">
        {Object.keys(formData).map((key) => (
          <div className="form-group" key={key}>
            <label className="form-label">{key}</label>
            <input
              type="number"
              name={key}
              value={formData[key]}
              onChange={handleChange}
              className="form-input"
              step="any"
              required
            />
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ minWidth: '200px' }}>
          {loading ? <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div> : 'Predict Sales'}
        </button>
      </div>
    </form>
  );
};

export default PredictionForm;
