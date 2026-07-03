import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  checkHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  },
  
  getModelInfo: async () => {
    const response = await api.get('/model-info');
    return response.data;
  },

  predictSingle: async (data) => {
    const response = await api.post('/predict', data);
    return response.data;
  },

  predictBatch: async (dataList) => {
    const response = await api.post('/predict-batch', { records: dataList });
    return response.data;
  },

  uploadCsv: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/history');
    return response.data;
  }
};

export default apiService;
