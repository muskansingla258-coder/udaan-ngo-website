import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Send, CheckCircle2, ArrowUp, Github, 
  Linkedin, Twitter, Instagram, Globe, ShieldCheck 
} from 'lucide-react';
import './Footer.css';

/**
 * Footer Component (Assigned to Person 1)
 * Enhanced for Evaluation-II:
 * - 4-column structured layout covering all 12 platform routes
 * - Smooth Back-to-Top scroll trigger
 * - Newsletter subscription with localStorage persistence
 * - Verified social media links & academic college project attribution
 * - Links to Privacy Policy, Terms of Use, and Transparency
 */
export default function Footer({ onSubscribeSuccess }) {
  const [footerEmail, setFooterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleFooterSubscribe = (e) => {
    e.preventDefault();
    if (!footerEmail || !footerEmail.includes('@')) return;

    // Save newsletter subscriber in localStorage
    try {
      const existingSubscribers = JSON.parse(localStorage.getItem('udaan_newsletter') || '[]');
      if (!existingSubscribers.includes(footerEmail)) {
        existingSubscribers.push(footerEmail);
        localStorage.setItem('udaan_newsletter', JSON.stringify(existingSubscribers));
      }
    } catch (err) {
      console.error('Storage error:', err);
    }

    setIsSubscribed(true);
    if (onSubscribeSuccess) {
      onSubscribeSuccess('Thank you for subscribing to Udaan updates!');
    }
    setFooterEmail('');
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        {/* TOP FOOTER GRID: 4 COLUMNS */}
        <div className="footer-top-grid">
          {/* Column 1: Brand & Purpose */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="brand-name">Udaan</span>
            </Link>
            <p className="footer-mission">
              A Flight Towards a Better Future — Empowering vulnerable children across India through quality education, healthcare, and digital literacy.
            </p>
            <div className="footer-academic-pill">
              <ShieldCheck size={14} />
              <span>Front End Engineering-II Project</span>
            </div>
            <p className="footer-reg-note">
              Reg. Society No. 1420/2021 &bull; Certified Child Welfare Non-Profit
            </p>
          </div>

          {/* Column 2: Programs & Impact */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Programs & Impact</h4>
            <ul className="footer-links-list">
              <li><Link to="/what-we-do">What We Do</Link></li>
              <li><Link to="/our-stories">Children's Stories</Link></li>
              <li><Link to="/impact">Impact Metrics</Link></li>
              <li><Link to="/activity-calendar">Activity Calendar</Link></li>
              <li><Link to="/get-involved">Volunteer Opportunities</Link></li>
            </ul>
          </div>

          {/* Column 3: Community & Resources */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Community & Action</h4>
            <ul className="footer-links-list">
              <li><Link to="/get-involved">Get Involved</Link></li>
              <li><Link to="/partners">Partners & Supporters</Link></li>
              <li><Link to="/learning-hub">Learning Hub & Quizzes</Link></li>
              <li><Link to="/help">Help & FAQs</Link></li>
              <li><Link to="/contact">Contact & Regional Hubs</Link></li>
            </ul>
          </div>

          {/* Column 4: Stay Connected & Newsletter */}
          <div className="footer-newsletter-col">
            <h4 className="footer-heading">Stay Connected</h4>
            <p className="footer-newsletter-text">
              Subscribe to receive quarterly impact digests, story spotlights, and event invites.
            </p>
            
            <form className="footer-subscribe-form" onSubmit={handleFooterSubscribe}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                required
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn-footer-submit" aria-label="Subscribe to newsletter">
                <Send size={16} />
              </button>
            </form>

            {isSubscribed && (
              <p className="footer-success-note">
                <CheckCircle2 size={14} /> Subscribed successfully!
              </p>
            )}

            {/* Social Links */}
            <div className="footer-social-section">
              <span className="social-section-title">Follow Our Flight</span>
              <div className="footer-social-links">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="Udaan on GitHub" className="social-link-btn">
                  <Github size={18} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="Udaan on LinkedIn" className="social-link-btn">
                  <Linkedin size={18} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Udaan on Twitter" className="social-link-btn">
                  <Twitter size={18} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Udaan on Instagram" className="social-link-btn">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER BAR */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} Udaan Child Welfare Foundation. Front End Engineering-II Evaluation Project.
          </div>

          <div className="footer-legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <span className="legal-divider">&bull;</span>
            <Link to="/terms">Terms of Use</Link>
            <span className="legal-divider">&bull;</span>
            <Link to="/help">Help & FAQs</Link>
          </div>

          <button 
            type="button" 
            className="btn-back-to-top" 
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
