import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div className="contact-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i> Back to Home
      </button>

      {/* Hero Section with Hospital Image */}
      <div className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content">
          <h1><i className="fas fa-headset"></i> Contact Us</h1>
          <p>We're here to help and answer any questions you might have</p>
        </div>
      </div>

      <div className="contact-grid">
        {/* Contact Information Cards */}
        <div className="contact-info-section">
          <h2>Get in Touch</h2>
          <p className="contact-subtitle">Reach out to us through any of these channels</p>
          
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon blue">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="contact-details">
                <h3>Visit Us</h3>
                <p>24 Healing Avenue, Medicity</p>
                <p>Lagos, Nigeria</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon green">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="contact-details">
                <h3>Call Us</h3>
                <p>+234 (800) 123-4567</p>
                <p>+234 (802) 345-6789</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon orange">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="contact-details">
                <h3>Email Us</h3>
                <p>support@carenexus.com</p>
                <p>info@carenexus.com</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon purple">
                <i className="fas fa-clock"></i>
              </div>
              <div className="contact-details">
                <h3>Working Hours</h3>
                <p>Mon - Fri: 8:00 AM - 8:00 PM</p>
                <p>Sat - Sun: 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="emergency-box">
            <i className="fas fa-ambulance"></i>
            <div>
              <h3>24/7 Emergency Contact</h3>
              <p>For medical emergencies, please call immediately</p>
              <span className="emergency-number">+234 800 999 0000</span>
            </div>
          </div>

          {/* Social Media */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <div className="social-icons-large">
              <a href="#" className="social-icon facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-icon twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-icon instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-icon linkedin"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="social-icon whatsapp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <div className="form-header">
            <h2>Send Us a Message</h2>
            <p>We'll get back to you within 24 hours</p>
          </div>
          
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! We will contact you soon.'); }}>
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-user"></i> Full Name</label>
                <input type="text" placeholder="Enter your full name" required />
              </div>
              <div className="form-group">
                <label><i className="fas fa-envelope"></i> Email Address</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-phone"></i> Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" />
              </div>
              <div className="form-group">
                <label><i className="fas fa-tag"></i> Subject</label>
                <input type="text" placeholder="Message subject" required />
              </div>
            </div>
            
            <div className="form-group">
              <label><i className="fas fa-comment"></i> Message</label>
              <textarea rows="5" placeholder="Write your message here..." required></textarea>
            </div>
            
            <button type="submit" className="submit-message-btn">
              <i className="fas fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952912260219!2d3.375295414770757!3d6.527988645278213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Hospital Location Map"
          ></iframe>
        </div>
        <div className="map-info">
          <h4><i className="fas fa-location-dot"></i> Our Main Location</h4>
          <p>24 Healing Avenue, Medicity, Lagos, Nigeria</p>
          <p><i className="fas fa-subway"></i> Nearest Metro: Healing Station (5 mins walk)</p>
        </div>
      </div>
    </div>
  );
}