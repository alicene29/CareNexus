import { NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const handleLogout = () => {
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('userEmail');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="navbar-new">
      <div className="navbar-container">
        {/* Logo Section - BIG & BOLD */}
        <div className="logo-section" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">
            <i className="fas fa-hospital-user"></i>
            <i className="fas fa-heartbeat heartbeat-icon"></i>
          </div>
          <div className="logo-text">
            <span className="logo-care">Care</span>
            <span className="logo-nexus">Nexus</span>
            <span className="logo-tagline">Hospital Management System</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="nav-links-new">
          <NavLink to="/" className={({ isActive }) => `nav-link-new ${isActive ? 'active' : ''}`}>
            <i className="fas fa-home"></i>
            <span>Home</span>
          </NavLink>

          {isLoggedIn && (
            <>
              <NavLink to="/birth" className={({ isActive }) => `nav-link-new ${isActive ? 'active' : ''}`}>
                <i className="fas fa-baby-carriage"></i>
                <span>Birth Reg</span>
              </NavLink>
              <NavLink to="/antenatal" className={({ isActive }) => `nav-link-new ${isActive ? 'active' : ''}`}>
                <i className="fas fa-female"></i>
                <span>Antenatal</span>
              </NavLink>
              <NavLink to="/records" className={({ isActive }) => `nav-link-new ${isActive ? 'active' : ''}`}>
                <i className="fas fa-database"></i>
                <span>Records</span>
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => `nav-link-new ${isActive ? 'active' : ''}`}>
                <i className="fas fa-info-circle"></i>
                <span>About</span>
              </NavLink>
            </>
          )}

          <NavLink to="/contact" className={({ isActive }) => `nav-link-new ${isActive ? 'active' : ''}`}>
            <i className="fas fa-envelope"></i>
            <span>Contact</span>
          </NavLink>

          {isLoggedIn ? (
            <button onClick={handleLogout} className="logout-btn-new">
              <i className="fas fa-sign-out-alt"></i>
              <span>Logout</span>
            </button>
          ) : (
            <NavLink to="/login" className={({ isActive }) => `nav-link-new login-btn ${isActive ? 'active' : ''}`}>
              <i className="fas fa-user-lock"></i>
              <span>Login</span>
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}