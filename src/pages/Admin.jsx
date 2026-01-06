import React, { useState } from 'react';
import './Admin.css';

const Admin = () => {
  const [mode, setMode] = useState('admin');
  const [showToast, setShowToast] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleMode = (targetMode) => {
    if (mode === targetMode) return;
    setMode(targetMode);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className={`admin-viewport ${mode}-theme`}>
      {/* Dynamic Background Elements */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      {/* Modern Toast */}
      <div className={`modern-toast ${showToast ? 'active' : ''}`}>
        <div className="toast-icon">✓</div>
        <div className="toast-content">
          <p className="toast-msg">Access Switched</p>
          <p className="toast-sub">{mode.toUpperCase()} Portal Active</p>
        </div>
      </div>

      <div className="auth-container">
        {/* Animated Brand Section */}
        <div className="brand-header animate-pop">
          <div className="logo-container">
            <img 
              src="data:image/png;base64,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" 
              alt="PEARL" 
              className="brand-logo"
            />
          </div>
          <h1 className="main-title">
            {mode === 'admin' ? 'Executive Gateway' : 'Employee Portal'}
          </h1>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="auth-card animate-slide-up">
          <div className="card-top-bar">
            <span className="status-indicator"></span>
            {mode === 'admin' ? 'ENCRYPTED ADMIN SESSION' : 'SECURE STAFF ACCESS'}
          </div>

          <form onSubmit={handleLogin} className="form-content">
            <div className="input-wrapper">
              <label>Corporate Identity</label>
              <div className="input-inner">
                <i className="icon-mail">✉</i>
                <input type="email" placeholder="name@pearl.com" required />
              </div>
            </div>

            <div className="input-wrapper">
              <div className="label-row">
                <label>Security Key</label>
                <button type="button" className="text-btn">Forgot?</button>
              </div>
              <div className="input-inner">
                <i className="icon-lock">🔒</i>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  required 
                />
                <button 
                  type="button" 
                  className="pass-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button className={`main-btn ${isLoading ? 'loading' : ''}`}>
              {isLoading ? <span className="spinner"></span> : 'Authenticate'}
            </button>
          </form>

          <div className="mode-switcher">
            <p>{mode === 'admin' ? 'Not an executive?' : 'Need manager access?'}</p>
            <button 
              className="switch-trigger"
              onClick={() => toggleMode(mode === 'admin' ? 'user' : 'admin')}
            >
              Switch to {mode === 'admin' ? 'Staff' : 'Admin'} Mode
            </button>
          </div>
        </div>

        <footer className="auth-footer animate-fade-in">
          <p>© 2024 Pearl Organisation. Secure Environment.</p>
        </footer>
      </div>
    </div>
  );
};

export default Admin;