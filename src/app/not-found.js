import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <section className="page-title" style={{ backgroundImage: 'url(/theme/images/breadcrumb.jpg)' }}>
        <div className="auto-container">
          <div className="title-outer text-center">
            <h1 className="title">404 - Page Not Found</h1>
            <ul className="page-breadcrumb">
              <li><Link href="/">Home</Link></li>
              <li>404 Error</li>
            </ul>
          </div>
        </div>
      </section>
      
      <section className="error-section text-center" style={{ padding: '120px 0' }}>
        <div className="auto-container">
          <div className="error-image" style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '120px', fontWeight: 'bold', color: '#fec608', margin: '0' }}>404</h2>
          </div>
          <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#111', marginBottom: '20px' }}>Oops! That Page Can’t Be Found</h3>
          <p style={{ margin: '20px 0 40px', color: '#666', fontSize: '16px' }}>The page you are looking for was moved, removed, renamed or might never existed.</p>
          <Link href="/" className="theme-btn btn-style-one hover-light">
            <span className="btn-title">Go to Home</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
