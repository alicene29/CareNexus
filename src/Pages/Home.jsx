import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [birthRecords, setBirthRecords] = useState([]);
  const [antenatalRecords, setAntenatalRecords] = useState([]);
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userEmail = localStorage.getItem('userEmail') || 'User';

  // Load records
  useEffect(() => {
    const savedBirth = localStorage.getItem('birthRecords');
    const savedAntenatal = localStorage.getItem('antenatalRecords');
    
    if (savedBirth) setBirthRecords(JSON.parse(savedBirth));
    if (savedAntenatal) setAntenatalRecords(JSON.parse(savedAntenatal));
  }, []);

  // Calculate stats
  const totalPatients = birthRecords.length + antenatalRecords.length;
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const birthsThisMonth = birthRecords.filter(record => {
    const recordDate = new Date(record.id);
    return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
  }).length;
  
  const antenatalThisMonth = antenatalRecords.filter(record => {
    const recordDate = new Date(record.id);
    return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
  }).length;
  
  const today = new Date().toDateString();
  const todayBirths = birthRecords.filter(record => {
    return new Date(record.id).toDateString() === today;
  }).length;
  
  const todayAntenatal = antenatalRecords.filter(record => {
    return new Date(record.id).toDateString() === today;
  }).length;
  const todayTotal = todayBirths + todayAntenatal;

  const birthPercentage = birthRecords.length > 0 ? Math.min((birthRecords.length / (totalPatients || 1)) * 100, 100) : 0;
  const antenatalPercentage = antenatalRecords.length > 0 ? Math.min((antenatalRecords.length / (totalPatients || 1)) * 100, 100) : 0;

  const recentAll = [
    ...birthRecords.map(r => ({ ...r, type: 'birth' })),
    ...antenatalRecords.map(r => ({ ...r, type: 'antenatal' }))
  ].sort((a, b) => b.id - a.id).slice(0, 5);

  return (
    <div className="home-dashboard">
      
      {/* HERO SECTION with BIG BOLD LOGO and HOSPITAL IMAGE */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-logo">
            <div className="big-logo">
              <i className="fas fa-hospital-user"></i>
              <span className="logo-text">Care<span className="nexus-text">Nexus</span></span>
            </div>
            <p className="hero-tagline">Excellence in Healthcare Management</p>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <i className="fas fa-smile"></i>
              <span>5000+</span>
              <small>Happy Patients</small>
            </div>
            <div className="hero-stat">
              <i className="fas fa-user-md"></i>
              <span>50+</span>
              <small>Expert Doctors</small>
            </div>
            <div className="hero-stat">
              <i className="fas fa-calendar-check"></i>
              <span>24/7</span>
              <small>Emergency Care</small>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="welcome-gradient">
        <div className="welcome-content">
          <i className="fas fa-heartbeat welcome-icon"></i>
          <div>
            <h1>Welcome back, {userEmail.split('@')[0]}!</h1>
            <p>Here's what's happening with your hospital today.</p>
          </div>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue-bg">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-info">
            <h3>{totalPatients}</h3>
            <p>Total Patients</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green-bg">
            <i className="fas fa-baby-carriage"></i>
          </div>
          <div className="stat-info">
            <h3>{birthRecords.length}</h3>
            <p>Total Births</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple-bg">
            <i className="fas fa-female"></i>
          </div>
          <div className="stat-info">
            <h3>{antenatalRecords.length}</h3>
            <p>Antenatal</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange-bg">
            <i className="fas fa-calendar-day"></i>
          </div>
          <div className="stat-info">
            <h3>{birthsThisMonth}</h3>
            <p>Births This Month</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon teal-bg">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="stat-info">
            <h3>{antenatalThisMonth}</h3>
            <p>Antenatal This Month</p>
          </div>
        </div>

        <div className="stat-card highlight">
          <div className="stat-icon red-bg">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-info">
            <h3>{todayTotal}</h3>
            <p>Today's Registrations</p>
          </div>
        </div>
      </div>

      {/* CHARTS Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3><i className="fas fa-chart-pie"></i> Patient Distribution</h3>
          <div className="pie-chart-container">
            <div className="pie-chart">
              <svg viewBox="0 0 100 100" width="150" height="150">
                <circle cx="50" cy="50" r="45" fill="#eef2f7" />
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="none" 
                  stroke="#1F6E8C" 
                  strokeWidth="20"
                  strokeDasharray={`${birthPercentage * 2.83} ${(100 - birthPercentage) * 2.83}`}
                  strokeDashoffset="0"
                  transform="rotate(-90 50 50)"
                />
                <text x="50" y="55" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1F6E8C">
                  {Math.round(birthPercentage)}%
                </text>
              </svg>
            </div>
            <div className="pie-legend">
              <div><span className="legend-color birth-color"></span> Births: {birthRecords.length}</div>
              <div><span className="legend-color antenatal-color"></span> Antenatal: {antenatalRecords.length}</div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3><i className="fas fa-chart-bar"></i> Monthly Activity</h3>
          <div className="bar-chart">
            <div className="bar-item">
              <span>Births</span>
              <div className="bar-bg">
                <div className="bar-fill" style={{ width: `${Math.min((birthRecords.length / (totalPatients || 1)) * 100, 100)}%`, background: '#1F6E8C' }}>
                  <span className="bar-value">{birthRecords.length}</span>
                </div>
              </div>
            </div>
            <div className="bar-item">
              <span>Antenatal</span>
              <div className="bar-bg">
                <div className="bar-fill" style={{ width: `${Math.min((antenatalRecords.length / (totalPatients || 1)) * 100, 100)}%`, background: '#2C9B77' }}>
                  <span className="bar-value">{antenatalRecords.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3><i className="fas fa-bolt"></i> Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn birth-btn" onClick={() => navigate('/birth')}>
            <i className="fas fa-baby-carriage"></i> New Birth Registration
          </button>
          <button className="action-btn antenatal-btn" onClick={() => navigate('/antenatal')}>
            <i className="fas fa-female"></i> New Antenatal Registration
          </button>
          <button className="action-btn records-btn" onClick={() => navigate('/records')}>
            <i className="fas fa-database"></i> View All Records
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h3><i className="fas fa-history"></i> Recent Activity</h3>
        {recentAll.length === 0 ? (
          <div className="no-activity">
            <p>No recent activity. Add some records!</p>
          </div>
        ) : (
          <div className="activity-list">
            {recentAll.map((record, index) => (
              <div key={record.id} className="activity-item">
                <div className="activity-icon">
                  {record.type === 'birth' ? '👶' : '🤰'}
                </div>
                <div className="activity-details">
                  <strong>{record.name}</strong>
                  <span>{record.type === 'birth' ? 'Birth registration' : 'Antenatal registration'}</span>
                  <small>{new Date(record.id).toLocaleString()}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quote Section */}
      <div className="quote-card">
        <i className="fas fa-quote-left"></i>
        <p>Providing quality healthcare through efficient management. Every record represents a life we care for.</p>
        <small>- CareNexus HMS</small>
      </div>
    </div>
  );
}