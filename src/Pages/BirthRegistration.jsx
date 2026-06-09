import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BirthRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', hospital: '', dob: '', gender: '', age: '',
    address: '', phone: '', weight: '', deliveryType: '', doctor: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const allFilled = Object.values(formData).every(val => val.trim() !== '');
    
    if (allFilled) {
      const newRecord = { 
        ...formData, 
        id: Date.now(),
        dateAdded: new Date().toLocaleString()
      };
      
      const existingRecords = JSON.parse(localStorage.getItem('birthRecords') || '[]');
      existingRecords.push(newRecord);
      localStorage.setItem('birthRecords', JSON.stringify(existingRecords));
      
      setMessage('✅ Birth registration successful! A new life has been recorded.');
      setTimeout(() => setMessage(''), 4000);
      
      setFormData({
        name: '', hospital: '', dob: '', gender: '', age: '',
        address: '', phone: '', weight: '', deliveryType: '', doctor: ''
      });
      
      // Scroll to top to show success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setMessage('⚠️ Please fill all fields before submitting.');
      setTimeout(() => setMessage(''), 4000);
    }
  };

  return (
    <div className="birth-registration-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i> Back to Home
      </button>

      {/* Hero Section */}
      <div className="birth-hero">
        <div className="birth-hero-overlay"></div>
        <div className="birth-hero-content">
          <i className="fas fa-baby-carriage"></i>
          <h1>Birth Registration</h1>
          <p>Every new life is a celebration. Register your patient's birth with care and precision.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="birth-form-container">
        <div className="birth-form-header">
          <h2><i className="fas fa-clipboard-list"></i> Newborn Registration Form</h2>
          <p>Please complete all fields below to register a new birth</p>
        </div>

        {message && <div className={`birth-message ${message.includes('✅') ? 'success' : 'error'}`}>{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="birth-form-grid">
            <div className="birth-input-group">
              <label><i className="fas fa-user"></i> Full Patient Name <span>*</span></label>
              <input 
                type="text" 
                name="name" 
                placeholder="Enter baby's full name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-hospital"></i> Hospital Name <span>*</span></label>
              <input 
                type="text" 
                name="hospital" 
                placeholder="Enter hospital name" 
                value={formData.hospital} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-calendar-alt"></i> Date of Birth <span>*</span></label>
              <input 
                type="date" 
                name="dob" 
                value={formData.dob} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-venus-mars"></i> Gender <span>*</span></label>
              <select name="gender" value={formData.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-clock"></i> Age <span>*</span></label>
              <input 
                type="number" 
                name="age" 
                placeholder="Enter age" 
                value={formData.age} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-map-marker-alt"></i> Residential Address <span>*</span></label>
              <input 
                type="text" 
                name="address" 
                placeholder="Enter full address" 
                value={formData.address} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-phone-alt"></i> Phone Number <span>*</span></label>
              <input 
                type="tel" 
                name="phone" 
                placeholder="Enter phone number" 
                value={formData.phone} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-weight-hanging"></i> Birth Weight (kg) <span>*</span></label>
              <input 
                type="text" 
                name="weight" 
                placeholder="e.g., 3.2 kg" 
                value={formData.weight} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-truck-medical"></i> Delivery Type <span>*</span></label>
              <select name="deliveryType" value={formData.deliveryType} onChange={handleChange} required>
                <option value="">Select Delivery Type</option>
                <option>Normal Delivery</option>
                <option>Cesarean Section (C-section)</option>
                <option>Assisted Delivery</option>
                <option>Water Birth</option>
                <option>Home Birth</option>
              </select>
            </div>

            <div className="birth-input-group">
              <label><i className="fas fa-user-md"></i> Attending Doctor <span>*</span></label>
              <input 
                type="text" 
                name="doctor" 
                placeholder="Doctor's full name" 
                value={formData.doctor} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="birth-form-actions">
            <button type="reset" className="reset-btn" onClick={() => setFormData({
              name: '', hospital: '', dob: '', gender: '', age: '',
              address: '', phone: '', weight: '', deliveryType: '', doctor: ''
            })}>
              <i className="fas fa-undo-alt"></i> Clear Form
            </button>
            <button type="submit" className="submit-birth-btn">
              <i className="fas fa-save"></i> Register New Birth
            </button>
          </div>
        </form>

        {/* Info Banner */}
        <div className="birth-info-banner">
          <i className="fas fa-info-circle"></i>
          <div>
            <h4>Why Birth Registration Matters</h4>
            <p>Birth registration is the first legal recognition of a child's existence. It helps protect children's rights, ensures access to healthcare, education, and social services.</p>
          </div>
        </div>
      </div>
    </div>
  );
}