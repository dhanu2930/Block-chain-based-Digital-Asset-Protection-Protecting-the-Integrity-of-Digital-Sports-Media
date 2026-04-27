import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Upload, Camera, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { generateMockSensorData } from '../utils/mockSensorData';

function UploadMedia() {
  const [file, setFile] = useState(null);
  const [sensorData, setSensorData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setSensorData(generateMockSensorData());
      setResult(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file || !sensorData) return;

    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('media', file);
    formData.append('gpsLocation', sensorData.gpsLocation);
    formData.append('deviceId', sensorData.deviceId);

    try {
      const response = await axios.post('http://localhost:3001/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to register asset. Ensure API and Blockchain are running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <h2 className="panel-title"><Upload /> Register Digital Asset</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Upload a sports photo or video. The simulated camera hardware will attach its GPS location and Device ID. The asset's cryptographic hash will be stored immutably on the blockchain.
      </p>

      <div className="form-group">
        <div 
          className={`file-drop ${file ? 'active' : ''}`}
          onClick={() => fileInputRef.current.click()}
        >
          <Upload size={48} color="var(--primary)" />
          <p>{file ? file.name : 'Click or drag file to upload'}</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
          />
        </div>
      </div>

      {sensorData && (
        <div className="form-group">
          <label>Simulated Data Layer (Hardware Metadata)</label>
          <div className="sensor-data-preview">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <MapPin size={16} /> GPS: {sensorData.gpsLocation}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Camera size={16} /> Device ID: {sensorData.deviceId}
            </div>
          </div>
        </div>
      )}

      <button 
        className="btn-primary" 
        onClick={handleUpload} 
        disabled={!file || loading}
      >
        {loading ? <div className="loader"></div> : 'Register to Blockchain'}
      </button>

      {error && (
        <div className="result-card error">
          <h3 style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <AlertCircle /> Registration Failed
          </h3>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="result-card success">
          <h3 style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <CheckCircle /> Successfully Registered
          </h3>
          <div className="data-row">
            <span className="data-label">Tx Hash:</span>
            <span className="data-value">{result.txHash}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Media Hash:</span>
            <span className="data-value">{result.mediaHash}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadMedia;
