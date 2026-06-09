import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AntenatalRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', hospital: '', edd: '', weeks: '', bloodGroup: '',
    address: '', phone: '', gravida: '', risk: '', appointment: ''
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
      
      const existingRecords = JSON.parse(localStorage.getItem('antenatalRecords') || '[]');
      existingRecords.push(newRecord);
      localStorage.setItem('antenatalRecords', JSON.stringify(existingRecords));
      
      setMessage('✅ Antenatal registration successful! Mother and baby are now in our care.');
      setTimeout(() => setMessage(''), 4000);
      
      setFormData({
        name: '', hospital: '', edd: '', weeks: '', bloodGroup: '',
        address: '', phone: '', gravida: '', risk: '', appointment: ''
      });
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setMessage('⚠️ Please fill all fields before submitting.');
      setTimeout(() => setMessage(''), 4000);
    }
  };

  return (
    <div className="antenatal-registration-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i> Back to Home
      </button>

      {/* Hero Section */}
      <div className="antenatal-hero">
        <div className="antenatal-hero-overlay"></div>
        <div className="antenatal-hero-content">
          <i className="fas fa-female"></i>
          <i className="fas fa-heartbeat heart-icon"></i>
          <h1>Antenatal Registration</h1>
          <p>Every mother deserves excellent care. Register your patient for comprehensive antenatal monitoring.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="antenatal-form-container">
        <div className="antenatal-form-header">
          <h2><i className="fas fa-clipboard-list"></i> Maternal Health Registration Form</h2>
          <p>Please complete all fields below to register an expectant mother</p>
        </div>

        {message && <div className={`antenatal-message ${message.includes('✅') ? 'success' : 'error'}`}>{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="antenatal-form-grid">
            <div className="antenatal-input-group">
              <label><i className="fas fa-user"></i> Mother's Full Name <span>*</span></label>
              <input 
                type="text" 
                name="name" 
                placeholder="Enter mother's full name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="antenatal-input-group">
              <label><i className="fas fa-hospital"></i> Hospital / Clinic <span>*</span></label>
              <input 
                type="text" 
                name="hospital" 
                placeholder="Enter hospital or clinic name" 
                value={formData.hospital} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="antenatal-input-group">
              <label><i className="fas fa-calendar-check"></i> Expected Due Date <span>*</span></label>
              <input 
                type="date" 
                name="edd" 
                value={formData.edd} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="antenatal-input-group">
              <label><i className="fas fa-hourglass-half"></i> Gestational Age (weeks) <span>*</span></label>
              <input 
                type="number" 
                name="weeks" 
                placeholder="Enter weeks of pregnancy" 
                value={formData.weeks} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="antenatal-input-group">
              <label><i className="fas fa-tint"></i> Blood Group <span>*</span></label>
              <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
                <option value="">Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>

            <div className="antenatal-input-group">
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

            <div className="antenatal-input-group">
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

            <div className="antenatal-input-group">
              <label><i className="fas fa-baby"></i> Previous Pregnancies <span>*</span></label>
              <input 
                type="number" 
                name="gravida" 
                placeholder="Number of previous pregnancies" 
                value={formData.gravida} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="antenatal-input-group">
              <label><i className="fas fa-exclamation-triangle"></i> High Risk? <span>*</span></label>
              <select name="risk" value={formData.risk} onChange={handleChange} required>
                <option value="">Select Risk Status</option>
                <option>No - Normal Pregnancy</option>
                <option>Yes - Gestational Diabetes</option>
                <option>Yes - Hypertension</option>
                <option>Yes - Multiple Pregnancy (Twins/Triplets)</option>
                <option>Yes - Previous C-section</option>
                <option>Yes - Other Medical Condition</option>
              </select>
            </div>

            <div className="antenatal-input-group">
              <label><i className="fas fa-calendar-plus"></i> Next Appointment <span>*</span></label>
              <input 
                type="date" 
                name="appointment" 
                value={formData.appointment} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="antenatal-form-actions">
            <button type="reset" className="reset-btn" onClick={() => setFormData({
              name: '', hospital: '', edd: '', weeks: '', bloodGroup: '',
              address: '', phone: '', gravida: '', risk: '', appointment: ''
            })}>
              <i className="fas fa-undo-alt"></i> Clear Form
            </button>
            <button type="submit" className="submit-antenatal-btn">
              <i className="fas fa-save"></i> Register Mother & Baby
            </button>
          </div>
        </form>

        {/* Info Banner */}
        <div className="antenatal-info-banner">
          <i className="fas fa-hand-holding-heart"></i>
          <div>
            <h4>Why Antenatal Care Matters</h4>
            <p>Regular antenatal check-ups help monitor the health of both mother and baby, detect complications early, and ensure a safe delivery. Early registration leads to better outcomes for both.</p>
          </div>
        </div>

        {/* Tips Section */}
        <div className="antenatal-tips">
          <h4><i className="fas fa-lightbulb"></i> Tips for a Healthy Pregnancy</h4>
          <div className="tips-grid">
            <div className="tip-card">
              <i className="fas fa-apple-alt"></i>
              <span>Eat nutritious foods rich in folic acid and iron</span>
            </div>
            <div className="tip-card">
              <i className="fas fa-tint"></i>
              <span>Stay hydrated - drink at least 8 glasses of water daily</span>
            </div>
            <div className="tip-card">
              <i className="fas fa-walking"></i>
              <span>Light exercise like walking helps maintain fitness</span>
            </div>
            <div className="tip-card">
              <i className="fas fa-bed"></i>
              <span>Get adequate rest and sleep (7-8 hours)</span>
            </div>
            <div className="tip-card">
              <i className="fas fa-calendar-check"></i>
              <span>Never miss scheduled antenatal appointments</span>
            </div>
            <div className="tip-card">
              <i className="fas fa-smile"></i>
              <span>Manage stress through relaxation techniques</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}