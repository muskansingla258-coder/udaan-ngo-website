import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Menu, X, Heart, ChevronDown, Calendar,
  BookOpen, Handshake, HelpCircle, ShieldCheck, Award
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { selectVolunteer, openPledgeModal } from '../store/volunteerSlice';
import './Navbar.css';

const PRIMARY_LINKS = [
  { to: '/what-we-do', label: 'What We Do' },
  { to: '/our-stories', label: 'Our Stories' },
  { to: '/impact', label: 'Impact' },
  { to: '/get-involved', label: 'Get Involved' }
];

const EXPLORE_LINKS = [
  { to: '/activity-calendar', label: 'Activity Calendar', desc: 'Workshops, drives & RSVP', Icon: Calendar },
  { to: '/learning-hub', label: 'Learning Hub', desc: 'Open Library books & quizzes', Icon: BookOpen },
  { to: '/partners', label: 'Partners & Supporters', desc: 'Colleges, CSR & grassroots allies', Icon: Handshake },
  { to: '/help', label: 'Help & FAQs', desc: 'Searchable knowledge base', Icon: HelpCircle }
];

/**
 * Navbar Component
 * Shared navigation header with Explore dropdown, mobile drawer, and Redux Passport badge.
 */
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  // Redux: read volunteer state and get dispatch to send actions
  const { pledgedActivities, isVolunteerSignedIn } = useSelector(selectVolunteer);
  const dispatch = useDispatch();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsExploreOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsExploreOpen(false);
      }
    };
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isExploreRouteActive =
    EXPLORE_LINKS.some((item) => item.to === location.pathname) ||
    location.pathname.startsWith('/volunteer-portal');

  const navClass = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;
  const mobileNavClass = ({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand" aria-label="Udaan Foundation Home">
          <div className="brand-icon">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 22C10 22 14 16 18 10C22 4 28 4 28 4C28 4 26 12 20 18C16 22 10 26 4 26L4 22Z" fill="#e86014"/>
              <path d="M12 24C16 24 19 20 22 15C25 10 29 10 29 10C29 10 27 16 23 20C19 23 15 26 12 26V24Z" fill="#f5a623" opacity="0.85"/>
            </svg>
          </div>
          <span className="brand-name">Udaan</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-nav desktop-nav" aria-label="Main Navigation">
          {PRIMARY_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}

          {/* Explore Dropdown */}
          <div
            className={`nav-dropdown ${isExploreOpen ? 'open' : ''} ${isExploreRouteActive ? 'active-parent' : ''}`}
            ref={dropdownRef}
          >
            <button
              type="button"
              className="nav-dropdown-trigger"
              onClick={() => setIsExploreOpen((prev) => !prev)}
              aria-expanded={isExploreOpen}
            >
              <span>Explore</span>
              <ChevronDown size={14} className={`dropdown-arrow ${isExploreOpen ? 'rotated' : ''}`} />
            </button>

            {isExploreOpen && (
              <div className="dropdown-menu" role="menu">
                <div className="dropdown-arrow-indicator"></div>

                {EXPLORE_LINKS.map(({ to, label, desc, Icon }) => (
                  <Link key={to} to={to} className="dropdown-item" role="menuitem">
                    <div className="item-icon-wrap"><Icon size={16} /></div>
                    <div className="item-text">
                      <strong>{label}</strong>
                      <span>{desc}</span>
                    </div>
                  </Link>
                ))}

                <Link to="/volunteer-portal" className="dropdown-item" role="menuitem">
                  <div className="item-icon-wrap"><ShieldCheck size={16} /></div>
                  <div className="item-text">
                    <strong>Volunteer Portal {isVolunteerSignedIn ? '(Active)' : '(Protected)'}</strong>
                    <span>Nested dashboard & passport</span>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* CTA Actions */}
        <div className="navbar-actions">
          <button
            type="button"
            className="btn-pledge-badge"
            onClick={() => dispatch(openPledgeModal())}
            aria-label={`Open Volunteer Passport (${pledgedActivities.length} pledged)`}
            title="View my pledged volunteer roles (Redux Store)"
          >
            <Award size={16} />
            <span>Passport</span>
            <span className="pledge-count-pill">{pledgedActivities.length}</span>
          </button>

          <Link to="/get-involved" className="btn-donate-nav btn-volunteer-nav" aria-label="Volunteer With Us">
            Volunteer With Us
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer">
          <nav className="mobile-nav-links" aria-label="Mobile Navigation">
            <div className="mobile-menu-section-label">Core Navigation</div>
            <NavLink to="/" className={mobileNavClass}>Home</NavLink>
            {PRIMARY_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={mobileNavClass}>
                {link.label}
              </NavLink>
            ))}

            <div className="mobile-menu-section-label">Explore & Features</div>
            {EXPLORE_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={mobileNavClass}>
                {link.to === '/learning-hub' ? 'Learning Hub & Quizzes' : link.label}
              </NavLink>
            ))}
            <NavLink to="/volunteer-portal" className={mobileNavClass}>
              Volunteer Portal (Protected)
            </NavLink>
            <NavLink to="/contact" className={mobileNavClass}>Contact Us</NavLink>

            <button
              type="button"
              className="mobile-pledge-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                dispatch(openPledgeModal());
              }}
            >
              <Award size={18} /> My Volunteer Passport ({pledgedActivities.length})
            </button>

            <Link
              to="/get-involved"
              className="btn-primary mobile-donate-btn"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Heart size={18} fill="currentColor" /> Volunteer With Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
