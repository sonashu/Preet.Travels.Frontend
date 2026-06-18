"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('bookings');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isMounted, setIsMounted] = useState(false);

  // Initial Mock Data for Bookings
  const [bookings, setBookings] = useState([
    { id: 'GT-1049', customer: 'Rajesh Kumar', phone: '9876543210', car: 'Innova Crysta', route: 'Chandigarh to Delhi', date: '2026-06-19', time: '06:00 AM', status: 'Confirmed', amount: '₹4,500' },
    { id: 'GT-1048', customer: 'Priya Sharma', phone: '9812345678', car: 'Maruti Dzire', route: 'Kharar to Amritsar', date: '2026-06-19', time: '09:30 AM', status: 'Pending', amount: '₹3,200' },
    { id: 'GT-1047', customer: 'Amit Patel', phone: '7012345678', car: 'Kia Carens', route: 'Chandigarh to Shimla', date: '2026-06-20', time: '11:00 AM', status: 'Completed', amount: '₹6,000' },
    { id: 'GT-1046', customer: 'Gurbaksh Singh', phone: '6283658255', car: 'Innova Hycross', route: 'Mohali to Delhi Airport', date: '2026-06-18', time: '02:00 AM', status: 'Cancelled', amount: '₹5,200' },
    { id: 'GT-1045', customer: 'Sanjay Dutt', phone: '9988776655', car: 'Maruti Ertiga', route: 'Zirakpur to Manali', date: '2026-06-21', time: '05:00 AM', status: 'Confirmed', amount: '₹8,500' },
    { id: 'GT-1044', customer: 'Meera Sen', phone: '8877665544', car: 'Honda Amaze', route: 'Chandigarh to Ludhiana', date: '2026-06-18', time: '04:15 PM', status: 'Completed', amount: '₹2,800' },
    { id: 'GT-1043', customer: 'Vikas Gupta', phone: '7654321098', car: 'Innova Crysta', route: 'Kharar to Delhi', date: '2026-06-22', time: '08:00 AM', status: 'Pending', amount: '₹4,500' }
  ]);

  // Initial Mock Data for Fleet
  const [fleet] = useState([
    { vehicle: 'Innova Crysta', plate: 'PB-65-AC-9087', driver: 'Gurpreet Singh', rating: '4.9 ★', status: 'On Duty' },
    { vehicle: 'Maruti Dzire', plate: 'PB-11-CB-4321', driver: 'Sunil Kumar', rating: '4.7 ★', status: 'Available' },
    { vehicle: 'Kia Carens', plate: 'PB-65-D-7612', driver: 'Manpreet Singh', rating: '4.8 ★', status: 'Available' },
    { vehicle: 'Innova Hycross', plate: 'PB-10-EE-0099', driver: 'Baljit Singh', rating: '5.0 ★', status: 'On Duty' },
    { vehicle: 'Maruti Ertiga', plate: 'PB-65-Y-2134', driver: 'Rakesh Verma', rating: '4.6 ★', status: 'Maintenance' },
    { vehicle: 'Honda Amaze', plate: 'PB-03-K-8811', driver: 'Jaswinder Singh', rating: '4.8 ★', status: 'Available' }
  ]);

  // Dashboard Stats Calculations
  const stats = {
    totalBookings: bookings.length,
    activeBookings: bookings.filter(b => b.status === 'Confirmed' || b.status === 'Pending').length,
    completedRides: bookings.filter(b => b.status === 'Completed').length,
    revenue: bookings
      .filter(b => b.status === 'Completed' || b.status === 'Confirmed')
      .reduce((sum, b) => sum + parseInt(b.amount.replace(/[^0-9]/g, '')), 0)
      .toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Update Booking Status Handler
  const handleUpdateStatus = (id, newStatus) => {
    setBookings(prevBookings => 
      prevBookings.map(b => b.id === id ? { ...b, status: newStatus } : b)
    );
  };

  // Logout Handler
  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      window.location.href = '/login';
    }
  };

  // Filter Bookings based on Search Query and Status filter
  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.car.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      {/* Hide the primary website header/footer for admin view */}
      <style jsx global>{`
        .main-header, .main-footer, .scroll-to-top {
          display: none !important;
        }
        body {
          background-color: #0b0b0b !important;
          color: #f5f5f5;
        }
        .page-wrapper {
          padding-top: 0 !important;
        }
      `}</style>

      {/* Embedded scoped dashboard CSS */}
      <style jsx>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background-color: #0b0b0b;
          font-family: 'Golos Text', sans-serif;
        }

        /* Sidebar styles */
        .admin-sidebar {
          width: 260px;
          background-color: #141414;
          border-right: 1px solid rgba(254, 198, 8, 0.1);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 100;
          transition: all 0.3s ease;
        }

        .sidebar-logo {
          padding: 25px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          text-align: center;
        }

        .sidebar-logo img {
          max-height: 38px;
          width: auto;
          height: auto;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
        }

        .sidebar-menu {
          padding: 25px 15px;
          flex-grow: 1;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 18px;
          color: #a0a0a0;
          text-decoration: none;
          border-radius: 10px;
          margin-bottom: 10px;
          cursor: pointer;
          transition: all 0.25s ease;
          font-weight: 500;
        }

        .menu-item:hover, .menu-item.active {
          color: #fff;
          background-color: rgba(254, 198, 8, 0.08);
        }

        .menu-item.active {
          border-left: 4px solid #fec608;
          padding-left: 14px;
        }

        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 18px;
          background: rgba(220, 53, 69, 0.08);
          border: 1px solid rgba(220, 53, 69, 0.15);
          color: #ea868f;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.25s ease;
          font-weight: 500;
        }

        .logout-btn:hover {
          background: rgba(220, 53, 69, 0.2);
          color: #fff;
          border-color: #dc3545;
        }

        /* Main Workspace Content Area */
        .admin-main {
          margin-left: 260px;
          flex-grow: 1;
          padding: 40px;
          transition: all 0.3s ease;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 35px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 20px;
        }

        .admin-title-area h2 {
          font-size: 26px;
          color: #fff;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .admin-title-area p {
          color: #777;
          margin-bottom: 0;
          font-size: 14px;
        }

        .admin-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #141414;
          padding: 8px 18px;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .profile-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #fec608;
          color: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
        }

        .profile-name {
          color: #fff;
          font-size: 14px;
          font-weight: 500;
        }

        /* Stats Cards section */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
          opacity: 0;
          transform: translateY(20px);
          animation: sectionEntry 0.5s ease forwards;
        }

        .stats-card {
          background-color: #141414;
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          padding: 24px;
          transition: all 0.3s ease;
        }

        .stats-card:hover {
          border-color: rgba(254, 198, 8, 0.2);
          transform: translateY(-4px);
        }

        .stats-label {
          color: #777;
          font-size: 14px;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stats-value {
          font-size: 28px;
          color: #fff;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .stats-trend {
          font-size: 13px;
          color: #28a745;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Filters and Tools */
        .table-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
          background: #141414;
          padding: 18px 24px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.03);
        }

        .search-input-box {
          position: relative;
          flex-grow: 1;
          max-width: 400px;
        }

        .search-input-box input {
          width: 100%;
          background: #0b0b0b;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 10px 16px 10px 40px;
          color: #fff;
          outline: none;
          font-size: 14px;
          transition: all 0.2s ease;
        }

        .search-input-box input:focus {
          border-color: #fec608;
          box-shadow: 0 0 10px rgba(254, 198, 8, 0.1);
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #555;
        }

        .filter-tabs {
          display: flex;
          gap: 8px;
        }

        .filter-btn {
          padding: 8px 16px;
          background: #0b0b0b;
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #a0a0a0;
          border-radius: 6px;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s ease;
        }

        .filter-btn:hover {
          color: #fff;
          border-color: rgba(254, 198, 8, 0.3);
        }

        .filter-btn.active {
          background: #fec608;
          color: #111;
          border-color: #fec608;
          font-weight: 600;
        }

        /* Modern Data Table */
        .dashboard-content-card {
          background-color: #141414;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.04);
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          animation: sectionEntry 0.6s ease 0.1s forwards;
        }

        @keyframes sectionEntry {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th {
          background-color: rgba(255, 255, 255, 0.02);
          color: #777;
          font-weight: 600;
          font-size: 13px;
          padding: 18px 24px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .admin-table td {
          padding: 16px 24px;
          font-size: 14px;
          color: #dfdfdf;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          vertical-align: middle;
        }

        .admin-table tbody tr {
          transition: background-color 0.2s ease;
        }

        .admin-table tbody tr:hover {
          background-color: rgba(255, 255, 255, 0.01);
        }

        /* Status Badge classes */
        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .badge-confirmed {
          background-color: rgba(40, 167, 69, 0.12);
          color: #5ddc74;
        }

        .badge-pending {
          background-color: rgba(255, 193, 7, 0.12);
          color: #ffda6a;
        }

        .badge-completed {
          background-color: rgba(0, 123, 255, 0.12);
          color: #6bb4ff;
        }

        .badge-cancelled {
          background-color: rgba(220, 53, 69, 0.12);
          color: #ea868f;
        }

        /* Quick Action Dropdown/Buttons */
        .actions-cell {
          display: flex;
          gap: 6px;
        }

        .action-icon-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: #a0a0a0;
          width: 32px;
          height: 32px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .action-icon-btn:hover {
          color: #fff;
          background: rgba(254, 198, 8, 0.15);
          border-color: rgba(254, 198, 8, 0.25);
        }

        .action-icon-btn.btn-success:hover {
          background: rgba(40, 167, 69, 0.2);
          border-color: #28a745;
          color: #28a745;
        }

        .action-icon-btn.btn-danger:hover {
          background: rgba(220, 53, 69, 0.2);
          border-color: #dc3545;
          color: #dc3545;
        }

        /* Empty state layout */
        .empty-table-state {
          padding: 50px;
          text-align: center;
          color: #777;
        }

        /* Responsive breakdown */
        @media (max-width: 991.98px) {
          .admin-sidebar {
            width: 70px;
          }
          .sidebar-logo, .menu-item span, .logout-btn span {
            display: none;
          }
          .menu-item, .logout-btn {
            justify-content: center;
            padding: 14px;
          }
          .admin-main {
            margin-left: 70px;
            padding: 20px;
          }
        }

        @media (max-width: 768px) {
          .admin-header {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }
          .table-controls {
            flex-direction: column;
            align-items: stretch;
          }
          .search-input-box {
            max-width: 100%;
          }
        }
      `}</style>

      {/* Main Admin layout wrapper */}
      <div className="admin-layout">
        {/* Sidebar Panel */}
        <aside className="admin-sidebar">
          <div className="sidebar-logo">
            <Link href="/"><img src="/theme/images/logo.png" alt="Gupta Travels Logo" /></Link>
          </div>
          <nav className="sidebar-menu">
            <div 
              className={`menu-item ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>Bookings</span>
            </div>
            <div 
              className={`menu-item ${activeTab === 'fleet' ? 'active' : ''}`}
              onClick={() => setActiveTab('fleet')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
              <span>Fleet Status</span>
            </div>
          </nav>
          <div className="sidebar-footer">
            <button className="logout-btn" onClick={handleLogout}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        {/* Dashboard Workspace */}
        <main className="admin-main">
          {/* Header Bar */}
          <header className="admin-header">
            <div className="admin-title-area">
              <h2>Gupta Travels Portal</h2>
              <p>Welcome back, Administrator. Real-time booking dashboard.</p>
            </div>
            <div className="admin-profile">
              <div className="profile-avatar">A</div>
              <span className="profile-name">Admin Console</span>
            </div>
          </header>

          {/* Metrics section */}
          <section className="stats-grid">
            <div className="stats-card">
              <div className="stats-label">Total Bookings</div>
              <div className="stats-value">{stats.totalBookings}</div>
              <div className="stats-trend">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
                <span>+12.5% this week</span>
              </div>
            </div>
            <div className="stats-card">
              <div className="stats-label">Active bookings</div>
              <div className="stats-value">{stats.activeBookings}</div>
              <div className="stats-trend" style={{ color: '#ffc107' }}>
                <span>In-progress trips</span>
              </div>
            </div>
            <div className="stats-card">
              <div className="stats-label">Completed rides</div>
              <div className="stats-value">{stats.completedRides}</div>
              <div className="stats-trend">
                <span>Safe drops</span>
              </div>
            </div>
            <div className="stats-card">
              <div className="stats-label">Est. Revenue</div>
              <div className="stats-value" style={{ color: '#fec608' }}>{stats.revenue}</div>
              <div className="stats-trend">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
                <span>Confirmed + Completed</span>
              </div>
            </div>
          </section>

          {/* Bookings View */}
          {activeTab === 'bookings' && (
            <>
              {/* Controls and Search */}
              <div className="table-controls">
                <div className="search-input-box">
                  <span className="search-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Search ID, customer, route, car..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="filter-tabs">
                  {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(status => (
                    <button
                      key={status}
                      className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                      onClick={() => setStatusFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Table */}
              <div className="dashboard-content-card">
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>Customer</th>
                        <th>Contact</th>
                        <th>Car</th>
                        <th>Route</th>
                        <th>Schedule</th>
                        <th>Fare</th>
                        <th>Status</th>
                        <th>Quick Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.length > 0 ? (
                        filteredBookings.map((b) => (
                          <tr key={b.id}>
                            <td style={{ fontWeight: '700', color: '#fec608' }}>{b.id}</td>
                            <td>{b.customer}</td>
                            <td>{b.phone}</td>
                            <td>{b.car}</td>
                            <td>{b.route}</td>
                            <td>
                              <div>{b.date}</div>
                              <div style={{ fontSize: '11px', color: '#777' }}>{b.time}</div>
                            </td>
                            <td>{b.amount}</td>
                            <td>
                              <span className={`status-badge badge-${b.status.toLowerCase()}`}>
                                {b.status}
                              </span>
                            </td>
                            <td>
                              <div className="actions-cell">
                                {b.status === 'Pending' && (
                                  <button
                                    className="action-icon-btn btn-success"
                                    title="Confirm Booking"
                                    onClick={() => handleUpdateStatus(b.id, 'Confirmed')}
                                  >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                      <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                  </button>
                                )}
                                {b.status === 'Confirmed' && (
                                  <button
                                    className="action-icon-btn"
                                    title="Mark Completed"
                                    onClick={() => handleUpdateStatus(b.id, 'Completed')}
                                  >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                      <circle cx="12" cy="12" r="10"></circle>
                                      <polyline points="12 6 12 12 16 14"></polyline>
                                    </svg>
                                  </button>
                                )}
                                {(b.status === 'Pending' || b.status === 'Confirmed') && (
                                  <button
                                    className="action-icon-btn btn-danger"
                                    title="Cancel Booking"
                                    onClick={() => {
                                      if (confirm(`Cancel booking ${b.id}?`)) {
                                        handleUpdateStatus(b.id, 'Cancelled');
                                      }
                                    }}
                                  >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                      <line x1="18" y1="6" x2="6" y2="18"></line>
                                      <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="9" className="empty-table-state">
                            No bookings found matching the filters.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Fleet Status View */}
          {activeTab === 'fleet' && (
            <div className="dashboard-content-card">
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Vehicle Model</th>
                      <th>Plate Number</th>
                      <th>Assigned Driver</th>
                      <th>Rating</th>
                      <th>Current Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fleet.map((f, index) => (
                      <tr key={index}>
                        <td style={{ fontWeight: '600' }}>{f.vehicle}</td>
                        <td style={{ fontFamily: 'monospace', fontSize: '15px' }}>{f.plate}</td>
                        <td>{f.driver}</td>
                        <td style={{ color: '#fec608' }}>{f.rating}</td>
                        <td>
                          <span className={`status-badge ${
                            f.status === 'Available' ? 'badge-confirmed' : 
                            f.status === 'On Duty' ? 'badge-completed' : 'badge-cancelled'
                          }`}>
                            {f.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
