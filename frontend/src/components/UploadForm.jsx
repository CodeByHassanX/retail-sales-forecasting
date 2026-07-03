import React, { useState, useRef } from 'react';
import { Upload, File, X } from 'lucide-react';

const UploadForm = ({ onUpload, loading }) => {
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      onUpload(file);
    }
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <form onSubmit={handleSubmit} className="glass card text-center">
      <h3 className="card-title justify-center mb-6">Upload Batch Data (CSV)</h3>
      
      {!file ? (
        <div 
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: '2px dashed var(--border-color)',
            borderRadius: '12px',
            padding: '3rem',
            cursor: 'pointer',
            background: 'rgba(255,255,255,0.02)',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}
        >
          <Upload size={48} color="var(--text-muted)" />
          <div>
            <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>Click or drag file to this area to upload</p>
            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Support for a single CSV upload</p>
          </div>
        </div>
      ) : (
        <div style={{
          background: 'rgba(15, 23, 42, 0.6)',
          borderRadius: '12px',
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: '1px solid var(--border-color)'
        }}>
          <div className="flex items-center gap-4">
            <File size={32} color="var(--primary-color)" />
            <div style={{ textAlign: 'left' }}>
              <p style={{ fontWeight: 500 }}>{file.name}</p>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>{(file.size / 1024).toFixed(2)} KB</p>
            </div>
          </div>
          <button type="button" onClick={clearFile} className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <X size={20} />
          </button>
        </div>
      )}

      <input 
        type="file" 
        accept=".csv" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        style={{ display: 'none' }} 
      />

      <div className="mt-6">
        <button type="submit" className="btn btn-primary" disabled={!file || loading} style={{ width: '100%' }}>
          {loading ? <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div> : 'Upload & Predict'}
        </button>
      </div>
    </form>
  );
};

export default UploadForm;
