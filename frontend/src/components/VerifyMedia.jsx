import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Search, CheckCircle, XCircle } from 'lucide-react';

function VerifyMedia() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleVerify = async () => {
    if (!file) return;

    setLoading(true);
    setResult(null);
    
    const formData = new FormData();
    formData.append('media', file);

    try {
      const response = await axios.post('http://localhost:3001/verify', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult({ ...response.data, success: true });
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setResult({ success: false, error: 'Asset not found on blockchain or integrity compromised.' });
      } else {
        setResult({ success: false, error: 'Failed to connect to API Gateway.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <h2 className="panel-title"><Search /> Verify Asset Integrity</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Upload a file to verify its provenance. The system will calculate its hash and query the Blockchain Network to check if it matches an authentic record.
      </p>

      <div className="form-group">
        <div 
          className={`file-drop ${file ? 'active' : ''}`}
          onClick={() => fileInputRef.current.click()}
        >
          <Search size={48} color="var(--primary)" />
          <p>{file ? file.name : 'Select file to verify'}</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
          />
        </div>
      </div>

      <button 
        className="btn-primary" 
        onClick={handleVerify} 
        disabled={!file || loading}
      >
        {loading ? <div className="loader"></div> : 'Verify Integrity'}
      </button>

      {result && result.success && (
        <div className="result-card success">
          <h3 style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <CheckCircle /> Authentic Asset Confirmed
          </h3>
          <div className="data-row">
            <span className="data-label">Media Hash:</span>
            <span className="data-value">{result.mediaHash}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Creator:</span>
            <span className="data-value">{result.creator}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Timestamp:</span>
            <span className="data-value">{new Date(parseInt(result.timestamp) * 1000).toLocaleString()}</span>
          </div>
          <div className="data-row">
            <span className="data-label">GPS Location:</span>
            <span className="data-value">{result.gpsLocation}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Device ID:</span>
            <span className="data-value">{result.deviceId}</span>
          </div>
        </div>
      )}

      {result && !result.success && (
        <div className="result-card error">
          <h3 style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <XCircle /> Verification Failed
          </h3>
          <p>{result.error}</p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
            This means the file has been altered or was never registered by an authorized camera.
          </p>
        </div>
      )}
    </div>
  );
}

export default VerifyMedia;
