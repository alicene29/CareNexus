import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i> Back to Home
      </button>

      {/* Hero Section with Hospital Image */}
      <div className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1><i className="fas fa-heartbeat"></i> About CareNexus</h1>
          <p>Transforming Healthcare Through Innovation & Compassion</p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="about-section">
        <div className="about-text-full">
          <h2>Our Story</h2>
          <p>Founded in 2020, CareNexus emerged from a simple yet powerful vision: to bridge the gap between quality healthcare and efficient management. We recognized that hospitals needed more than just medical expertise – they needed a seamless system to manage patient records, streamline registrations, and provide compassionate care.</p>
          <p>Today, CareNexus stands as a trusted partner for hospitals, clinics, and healthcare providers across Nigeria. Our platform has helped thousands of families receive timely care, ensured accurate record-keeping for medical professionals, and empowered healthcare workers to focus on what matters most – saving lives.</p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="mission-vision-grid">
        <div className="mission-card">
          <div className="mission-icon">
            <i className="fas fa-bullseye"></i>
          </div>
          <h3>Our Mission</h3>
          <p>To provide healthcare institutions with an intuitive, reliable, and secure hospital management system that enhances patient care, reduces administrative burden, and improves overall operational efficiency.</p>
        </div>
        <div className="vision-card">
          <div className="vision-icon">
            <i className="fas fa-eye"></i>
          </div>
          <h3>Our Vision</h3>
          <p>To become Africa's leading healthcare technology partner, revolutionizing patient management and creating a healthier future where every life receives the care it deserves.</p>
        </div>
      </div>

      {/* Core Values */}
      <div className="values-section">
        <h2><i className="fas fa-gem"></i> Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <i className="fas fa-heart"></i>
            <h4>Compassion</h4>
            <p>We put patients first, treating every individual with dignity, respect, and genuine care.</p>
          </div>
          <div className="value-card">
            <i className="fas fa-shield-alt"></i>
            <h4>Integrity</h4>
            <p>We uphold the highest standards of honesty, transparency, and ethical conduct.</p>
          </div>
          <div className="value-card">
            <i className="fas fa-rocket"></i>
            <h4>Innovation</h4>
            <p>We embrace technology to continuously improve healthcare delivery and management.</p>
          </div>
          <div className="value-card">
            <i className="fas fa-users"></i>
            <h4>Excellence</h4>
            <p>We strive for excellence in everything we do, from code to customer service.</p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="about-stats">
        <div className="stat-item">
          <div className="stat-number">5000+</div>
          <div className="stat-label">Patients Served</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">50+</div>
          <div className="stat-label">Partner Hospitals</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">100+</div>
          <div className="stat-label">Medical Professionals</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support Available</div>
        </div>
      </div>

      {/* What We Offer */}
      <div className="offer-section">
        <h2><i className="fas fa-cogs"></i> What We Offer</h2>
        <div className="offer-grid">
          <div className="offer-card">
            <i className="fas fa-baby-carriage"></i>
            <h4>Birth Registration</h4>
            <p>Seamless digital birth record management with comprehensive medical fields and instant documentation.</p>
          </div>
          <div className="offer-card">
            <i className="fas fa-female"></i>
            <h4>Antenatal Care</h4>
            <p>Complete maternal health tracking from first visit to delivery, ensuring healthy mothers and babies.</p>
          </div>
          <div className="offer-card">
            <i className="fas fa-database"></i>
            <h4>Smart Records</h4>
            <p>Secure, encrypted patient records accessible anytime, anywhere with edit and delete capabilities.</p>
          </div>
          <div className="offer-card">
            <i className="fas fa-chart-line"></i>
            <h4>Analytics Dashboard</h4>
            <p>Real-time insights into hospital performance, patient trends, and operational metrics.</p>
          </div>
        </div>
      </div>

      {/* Empowering Patients Section */}
      <div className="empower-section">
        <div className="empower-content">
          <div className="empower-text">
            <h2><i className="fas fa-hand-holding-heart"></i> Empowering Patients, Transforming Lives</h2>
            <p>At CareNexus, we believe that every patient deserves access to quality healthcare. Our platform empowers you to:</p>
            <ul>
              <li><i className="fas fa-check-circle"></i> Access your medical records instantly</li>
              <li><i className="fas fa-check-circle"></i> Track your health journey from pregnancy to delivery</li>
              <li><i className="fas fa-check-circle"></i> Receive timely reminders for appointments and check-ups</li>
              <li><i className="fas fa-check-circle"></i> Communicate seamlessly with your healthcare providers</li>
              <li><i className="fas fa-check-circle"></i> Take control of your family's health information</li>
            </ul>
            <p className="empower-quote">"Your health is your greatest wealth. We're here to help you protect it."</p>
          </div>
          <div className="empower-image">
            <i className="fas fa-stethoscope"></i>
            <i className="fas fa-user-md"></i>
            <i className="fas fa-heartbeat"></i>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="whyus-section">
        <h2><i className="fas fa-question-circle"></i> Why Choose CareNexus?</h2>
        <div className="whyus-grid">
          <div className="whyus-card">
            <i className="fas fa-lock"></i>
            <h4>Secure & Compliant</h4>
            <p>Industry-standard encryption protects all patient data.</p>
          </div>
          <div className="whyus-card">
            <i className="fas fa-mobile-alt"></i>
            <h4>Mobile Responsive</h4>
            <p>Access your records from any device, anywhere.</p>
          </div>
          <div className="whyus-card">
            <i className="fas fa-headset"></i>
            <h4>24/7 Support</h4>
            <p>Our dedicated team is always ready to assist you.</p>
          </div>
          <div className="whyus-card">
            <i className="fas fa-charging-station"></i>
            <h4>Continuous Innovation</h4>
            <p>Regular updates with new features and improvements.</p>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="testimonial-section">
        <i className="fas fa-quote-left"></i>
        <p>CareNexus has transformed how we manage our hospital. The birth registration system is intuitive, and the ability to edit and delete records has saved us countless hours. Our staff loves it, and our patients are happier.</p>
        <div className="testimonial-author">
          <i className="fas fa-user-circle"></i>
          <div>
            <strong>Dr. Alice Nwogu </strong>
            <span>Chief Medical Officer, Healing Hospital</span>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta-section">
        <h3>Ready to Transform Your Healthcare Experience?</h3>
        <p>Join thousands of satisfied patients and healthcare providers using CareNexus.</p>
        <div className="cta-buttons">
          <button className="cta-btn primary" onClick={() => navigate('/contact')}>
            <i className="fas fa-envelope"></i> Contact Us Today
          </button>
          <button className="cta-btn secondary" onClick={() => navigate('/login')}>
            <i className="fas fa-user-plus"></i> Get Started
          </button>
        </div>
      </div>
    </div>
  );
}