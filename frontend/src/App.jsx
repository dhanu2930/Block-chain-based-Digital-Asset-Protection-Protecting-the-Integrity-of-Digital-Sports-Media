import React, { useState } from 'react';
import UploadMedia from './components/UploadMedia';
import VerifyMedia from './components/VerifyMedia';
import { ShieldCheck } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('upload');

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <h1><ShieldCheck size={32} /> Sports Provenance</h1>
        </div>
        <nav className="nav-links">
          <button 
            className={`nav-btn ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            Register Media
          </button>
          <button 
            className={`nav-btn ${activeTab === 'verify' ? 'active' : ''}`}
            onClick={() => setActiveTab('verify')}
          >
            Verify Integrity
          </button>
        </nav>
      </header>

      <main>
        {activeTab === 'upload' ? <UploadMedia /> : <VerifyMedia />}
      </main>
    </div>
  );
}

export default App;
