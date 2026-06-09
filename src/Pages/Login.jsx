import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  
  // Reset form
  const [resetEmail, setResetEmail] = useState('');

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', loginEmail);
      showMessage('✅ Login successful! Redirecting...', 'success');
      setTimeout(() => {
        navigate('/');
        window.location.reload();
      }, 1000);
    } else {
      showMessage('❌ Please enter email and password', 'error');
    }
  };

  // Handle Register
  const handleRegister = (e) => {
    e.preventDefault();
    if (regName && regEmail && regPassword && regConfirm) {
      if (regPassword === regConfirm) {
        // Save registered user to localStorage
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        users.push({ name: regName, email: regEmail, password: regPassword });
        localStorage.setItem('registeredUsers', JSON.stringify(users));
        
        showMessage('🎉 Registration successful! You can now log in.', 'success');
        
        // Clear form and switch to login
        setRegName('');
        setRegEmail('');
        setRegPassword('');
        setRegConfirm('');
        setActiveTab('login');
      } else {
        showMessage('⚠️ Passwords do not match!', 'error');
      }
    } else {
      showMessage('⚠️ Please fill all fields', 'error');
    }
  };

  // Handle Reset Password
  const handleReset = (e) => {
    e.preventDefault();
    if (resetEmail && resetEmail.includes('@')) {
      // Check if email exists
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userExists = users.some(u => u.email === resetEmail);
      
      if (userExists) {
        showMessage(`📧 Reset link sent to ${resetEmail} (demo mode)`, 'success');
      } else {
        showMessage(`⚠️ No account found with ${resetEmail}`, 'error');
      }
      setResetEmail('');
    } else {
      showMessage('⚠️ Enter a valid email address', 'error');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-header">
          <i className="fas fa-heartbeat"></i>
          <h2>CareNexus HMS</h2>
          <p>Hospital Management System</p>
        </div>

        {/* Tab Buttons */}
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            <i className="fas fa-sign-in-alt"></i> Login
          </button>
          <button 
            className={`tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            <i className="fas fa-user-plus"></i> Register
          </button>
          <button 
            className={`tab ${activeTab === 'reset' ? 'active' : ''}`}
            onClick={() => setActiveTab('reset')}
          >
            <i className="fas fa-key"></i> Reset
          </button>
        </div>

        {/* Message Display */}
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        {/* LOGIN FORM */}
        {activeTab === 'login' && (
          <form onSubmit={handleLogin} className="form">
            <div className="input-group">
              <label><i className="fas fa-envelope"></i> Email Address</label>
              <input 
                type="email" 
                placeholder="admin@carenexus.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label><i className="fas fa-lock"></i> Password</label>
              <input 
                type="password" 
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary">
              <i className="fas fa-sign-in-alt"></i> Login
            </button>
          </form>
        )}

        {/* REGISTER FORM */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="form">
            <div className="input-group">
              <label><i className="fas fa-user"></i> Full Name</label>
              <input 
                type="text" 
                placeholder="Dr. John Doe"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label><i className="fas fa-envelope"></i> Email Address</label>
              <input 
                type="email" 
                placeholder="doctor@hospital.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label><i className="fas fa-lock"></i> Password</label>
              <input 
                type="password" 
                placeholder="Create password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label><i className="fas fa-check-circle"></i> Confirm Password</label>
              <input 
                type="password" 
                placeholder="Confirm password"
                value={regConfirm}
                onChange={(e) => setRegConfirm(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary">
              <i className="fas fa-user-plus"></i> Register
            </button>
          </form>
        )}

        {/* RESET PASSWORD FORM */}
        {activeTab === 'reset' && (
          <form onSubmit={handleReset} className="form">
            <div className="input-group">
              <label><i className="fas fa-envelope"></i> Registered Email</label>
              <input 
                type="email" 
                placeholder="Enter your email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />
            </div>
            <p className="reset-hint">
              <i className="fas fa-info-circle"></i> We'll send a password reset link to your email (demo)
            </p>
            <button type="submit" className="btn-primary">
              <i className="fas fa-paper-plane"></i> Send Reset Link
            </button>
          </form>
        )}

        <div className="login-footer">
          <p>Secure Patient Portal • 24/7 Support</p>
        </div>
      </div>
    </div>
  );
}