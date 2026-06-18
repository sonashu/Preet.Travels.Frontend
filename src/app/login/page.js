"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Floating label active states
  const [userActive, setUserActive] = useState(false);
  const [passActive, setPassActive] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setIsLoading(true);

    // Simulate authentication processing
    setTimeout(() => {
      if (username.toLowerCase() === 'admin' && password === 'admin123') {
        setIsLoading(false);
        setSuccess(true);
        // Simulate redirect to dashboard
        setTimeout(() => {
          window.location.href = '/admin';
        }, 2000);
      } else {
        setIsLoading(false);
        setError('Invalid credentials. (Hint: admin / admin123)');
      }
    }, 1500);
  };

  return (
    <>
      {/* CSS Stylesheet wrapper for encapsulation */}
      <style jsx global>{`
        .login-section {
          position: relative;
          background: radial-gradient(circle at 50% 50%, #1a1a1a 0%, #0d0d0d 100%);
          min-height: 700px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 20px;
          overflow: hidden;
        }

        /* Ambient floating light orbs */
        .glow-orb-1 {
          position: absolute;
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(254, 198, 8, 0.07) 0%, transparent 70%);
          top: 15%;
          left: 10%;
          border-radius: 50%;
          animation: floatOrb1 18s infinite ease-in-out alternate;
          pointer-events: none;
          z-index: 1;
        }

        .glow-orb-2 {
          position: absolute;
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, rgba(254, 198, 8, 0.05) 0%, transparent 70%);
          bottom: 15%;
          right: 10%;
          border-radius: 50%;
          animation: floatOrb2 22s infinite ease-in-out alternate;
          pointer-events: none;
          z-index: 1;
        }

        @keyframes floatOrb1 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(60px, 40px) scale(1.15); }
        }

        @keyframes floatOrb2 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-70px, -50px) scale(0.9); }
        }

        /* Glassmorphism Card Container */
        .login-card-wrapper {
          position: relative;
          z-index: 5;
          width: 100%;
          max-width: 440px;
        }

        .login-card {
          background: rgba(22, 22, 22, 0.75);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(254, 198, 8, 0.15);
          border-radius: 16px;
          padding: 45px 35px;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.65);
          opacity: 0;
          transform: translateY(40px);
          animation: cardEntry 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes cardEntry {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Logo Area */
        .login-logo-area {
          text-align: center;
          margin-bottom: 35px;
        }

        .login-logo-area img {
          max-height: 55px;
          width: auto;
          height: auto;
          display: inline-block;
          filter: drop-shadow(0 2px 8px rgba(0,0,0,0.5));
        }

        /* Form elements */
        .login-input-group {
          position: relative;
          margin-bottom: 25px;
        }

        .login-input-group label {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #888;
          pointer-events: none;
          transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
          font-size: 15px;
          z-index: 2;
        }

        .login-input-group input {
          width: 100%;
          padding: 16px 16px;
          background: rgba(10, 10, 10, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #fff;
          font-size: 15px;
          outline: none;
          transition: all 0.25s ease;
          position: relative;
          z-index: 1;
        }

        .login-input-group input:focus {
          border-color: #fec608;
          box-shadow: 0 0 12px rgba(254, 198, 8, 0.18);
          background: rgba(0, 0, 0, 0.75);
        }

        /* Floating label active mechanics */
        .login-input-group.label-active label {
          top: 0;
          transform: translateY(-50%) scale(0.8);
          background: #161616;
          padding: 0 8px;
          color: #fec608;
          left: 12px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        /* Password visibility switch */
        .pass-toggle-btn {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #777;
          cursor: pointer;
          outline: none;
          padding: 0;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s ease;
        }

        .pass-toggle-btn:hover {
          color: #fec608;
        }

        /* Interactive login button */
        .login-submit-btn {
          background: #fec608;
          color: #111;
          font-weight: 600;
          border: none;
          border-radius: 10px;
          padding: 15px;
          width: 100%;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 30px;
          box-shadow: 0 4px 15px rgba(254, 198, 8, 0.15);
        }

        .login-submit-btn:hover {
          background: #e2af06;
          box-shadow: 0 6px 20px rgba(254, 198, 8, 0.35);
          transform: translateY(-2px);
        }

        .login-submit-btn:active {
          transform: translateY(0);
        }

        /* Loading Spinner */
        .auth-spinner {
          border: 3px solid rgba(17, 17, 17, 0.15);
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border-left-color: #111;
          animation: authSpin 0.9s linear infinite;
          margin-right: 10px;
        }

        @keyframes authSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Form feedback messages */
        .auth-error-card {
          background: rgba(220, 53, 69, 0.12);
          border-left: 4px solid #dc3545;
          color: #ea868f;
          padding: 14px 16px;
          border-radius: 6px;
          font-size: 14px;
          margin-bottom: 20px;
          animation: cardShake 0.4s ease-in-out;
          display: flex;
          align-items: center;
        }

        @keyframes cardShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }

        /* Success overlay state */
        .auth-success-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          animation: successFadeIn 0.5s ease forwards;
        }

        @keyframes successFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .success-checkmark-holder {
          width: 80px;
          height: 80px;
          background: rgba(40, 167, 69, 0.1);
          border: 2px solid #28a745;
          color: #28a745;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 25px;
          animation: checkmarkPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }

        @keyframes checkmarkPop {
          0% { transform: scale(0.4); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .auth-success-state h3 {
          color: #28a745;
          margin-bottom: 12px;
          font-size: 24px;
          font-weight: 600;
        }

        .auth-success-state p {
          color: #a0a0a0;
          font-size: 15px;
        }

        /* Footer Link Options */
        .auth-bottom-links {
          display: flex;
          justify-content: space-between;
          margin-top: 25px;
          font-size: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 20px;
        }

        .auth-bottom-links a {
          color: #888;
          text-decoration: none;
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .auth-bottom-links a:hover {
          color: #fec608;
        }
      `}</style>

      {/* Main Breadcrumb Banner */}
      <section className="page-title" style={{ backgroundImage: 'url(/theme/images/breadcrumb.jpg)' }}>
        <div className="auto-container">
          <div className="title-outer text-center">
            <h1 className="title">Admin Login</h1>
            <ul className="page-breadcrumb">
              <li><Link href="/">Home</Link></li>
              <li>Login</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Main Login Form Container */}
      <section className="login-section">
        {/* Glow ambient background elements */}
        <div className="glow-orb-1"></div>
        <div className="glow-orb-2"></div>

        <div className="login-card-wrapper">
          <div className="login-card">
            {!success ? (
              <form onSubmit={handleSubmit}>
                {/* Rebranded logo */}
                <div className="login-logo-area">
                  <img src="/theme/images/logo.png" alt="Gupta Travels Logo" />
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="auth-error-card">
                    <svg style={{ marginRight: '10px', flexShrink: 0 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <span>{error}</span>
                  </div>
                )}

                {/* Username Input */}
                <div className={`login-input-group ${userActive || username ? 'label-active' : ''}`}>
                  <label htmlFor="username">Username / Email</label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setUserActive(true)}
                    onBlur={() => setUserActive(false)}
                    autoComplete="username"
                  />
                </div>

                {/* Password Input */}
                <div className={`login-input-group ${passActive || password ? 'label-active' : ''}`}>
                  <label htmlFor="password">Password</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setPassActive(true)}
                    onBlur={() => setPassActive(false)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="pass-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="auth-spinner"></div>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Log In</span>
                  )}
                </button>

                {/* Footer helpers */}
                <div className="auth-bottom-links">
                  <Link href="/">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12"></line>
                      <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Back to Home
                  </Link>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Please contact the system administrator to reset your password.'); }}>
                    Forgot Password?
                  </a>
                </div>
              </form>
            ) : (
              /* Success Anim State */
              <div className="auth-success-state">
                <div className="success-checkmark-holder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3>Login Successful!</h3>
                <p>Welcome back, Administrator. Redirecting to your dashboard...</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
