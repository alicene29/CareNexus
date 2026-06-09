import { useState, useEffect } from 'react'

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())

  useEffect(() => {
    setCurrentYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="modern-footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section">
          <div className="footer-logo">
            <span className="footer-logo-icon">⚕️</span>
            <h3>Care <span>Nexus</span></h3>
          </div>
          <p className="footer-description">
            Intelligent Hospital Management System for maternal and newborn healthcare. 
            Secure, modern, and patient-centric.
          </p>
          <div className="footer-social">
            <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4><i className="fas fa-link"></i> Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/"><i className="fas fa-chevron-right"></i> Home</a></li>
            <li><a href="/about"><i className="fas fa-chevron-right"></i> About Us</a></li>
            <li><a href="/contact"><i className="fas fa-chevron-right"></i> Contact</a></li>
            <li><a href="/login"><i className="fas fa-chevron-right"></i> Login Portal</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h4><i className="fas fa-stethoscope"></i> Our Services</h4>
          <ul className="footer-links">
            <li><i className="fas fa-baby-carriage"></i> Birth Registration</li>
            <li><i className="fas fa-female"></i> Antenatal Care</li>
            <li><i className="fas fa-chart-line"></i> Patient Records</li>
            <li><i className="fas fa-headset"></i> 24/7 Support</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4><i className="fas fa-address-card"></i> Contact Info</h4>
          <ul className="footer-contact">
            <li><i className="fas fa-map-marker-alt"></i> 24 Healing Avenue, Medicity</li>
            <li><i className="fas fa-phone-alt"></i> +234 (800) 123-4567</li>
            <li><i className="fas fa-envelope"></i> support@carenexus.com</li>
            <li><i className="fas fa-clock"></i> 24/7 Emergency Support</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {currentYear} Care Nexus Hospital Management System. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}