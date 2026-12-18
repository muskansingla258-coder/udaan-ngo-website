import React from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck, Award, BookmarkCheck, Calendar, LogOut,
  Clock, MapPin, Trash2, UserCheck, BookOpen, ArrowRight
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSelector, useDispatch } from 'react-redux';
import {
  VOLUNTEER_ROLES,
  PREFERRED_CITIES,
  selectVolunteer,
  selectTotalHours,
  signOutVolunteer,
  removePledge,
  setVolunteerProfile
} from '../store/volunteerSlice';
import { useApp } from '../context/AppContext';
import { sampleCalendarEvents } from '../data/calendarData';
import Breadcrumbs from '../components/Breadcrumbs';
import './VolunteerPortal.css';

/**
 * VolunteerPortalLayout (Nested Routes Shell with <Outlet />)
 * Syllabus Concepts Demonstrated:
 * - React Router Nested Routes & <Outlet />
 * - Protected Route Layout
 * - Combining Redux Toolkit store + Context API state
 */
export function VolunteerPortalLayout({ showToast }) {
  useDocumentTitle('Volunteer Portal');
  const navigate = useNavigate();
  const { volunteerAccount, pledgedActivities } = useSelector(selectVolunteer);
  const totalHours = useSelector(selectTotalHours);
  const dispatch = useDispatch();
  const { savedBooks, rsvps } = useApp();

  const handleSignOut = () => {
    dispatch(signOutVolunteer());
    if (showToast) showToast('Signed out of Volunteer Portal.', 'info');
    navigate('/volunteer-login');
  };

  return (
    <main className="volunteer-portal-page">
      <Breadcrumbs items={[{ label: 'Volunteer Portal' }]} />

      <section className="vp-header-section">
        <div className="container vp-header-wrap">
          <div>
            <span className="badge-pill badge-orange">
              <ShieldCheck size={13} /> Protected Nested Portal
            </span>
            <h1 className="vp-title">
              Welcome, {volunteerAccount?.name || 'Volunteer'}
            </h1>
            <p className="vp-subtitle">
              {volunteerAccount?.role || 'Community Mentor'} &bull; {volunteerAccount?.email}
            </p>
          </div>

          <div className="vp-header-actions">
            <div className="vp-quick-stat">
              <strong>{pledgedActivities.length}</strong>
              <span>Pledges ({totalHours} hrs/mo)</span>
            </div>
            <div className="vp-quick-stat">
              <strong>{savedBooks.length + rsvps.length}</strong>
              <span>Saved & RSVPs</span>
            </div>
            <button type="button" className="btn-outline vp-signout-btn" onClick={handleSignOut}>
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>

        {/* Nested Route Sub-Navigation */}
        <div className="container">
          <nav className="vp-subnav" aria-label="Volunteer Portal Sections">
            <NavLink
              to="/volunteer-portal"
              end
              className={({ isActive }) => `vp-tab ${isActive ? 'active' : ''}`}
            >
              <UserCheck size={16} /> Overview
            </NavLink>
            <NavLink
              to="/volunteer-portal/passport"
              className={({ isActive }) => `vp-tab ${isActive ? 'active' : ''}`}
            >
              <Award size={16} /> Volunteer Passport ({pledgedActivities.length})
            </NavLink>
            <NavLink
              to="/volunteer-portal/saved"
              className={({ isActive }) => `vp-tab ${isActive ? 'active' : ''}`}
            >
              <BookmarkCheck size={16} /> Saved Books & RSVPs ({savedBooks.length + rsvps.length})
            </NavLink>
          </nav>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <Outlet />
        </div>
      </section>
    </main>
  );
}

/**
 * Nested Index Route: /volunteer-portal
 */
export function VolunteerDashboardTab() {
  const { volunteerRole, preferredCity, pledgedActivities } = useSelector(selectVolunteer);
  const totalHours = useSelector(selectTotalHours);
  const { savedBooks, rsvps, customActivities } = useApp();

  return (
    <div className="vp-overview-grid">
      <div className="vp-card">
        <h3>Active Volunteer Profile</h3>
        <p className="vp-card-desc">Synchronized via Redux Toolkit store with localStorage persistence.</p>
        <ul className="vp-info-list">
          <li><strong>Track:</strong> {volunteerRole}</li>
          <li><strong>Preferred Hub:</strong> {preferredCity}</li>
          <li><strong>Monthly Commitment:</strong> {totalHours} hours across {pledgedActivities.length} roles</li>
        </ul>
        <Link to="/volunteer-portal/passport" className="btn-primary vp-card-cta">
          Manage Passport <ArrowRight size={16} />
        </Link>
      </div>

      <div className="vp-card">
        <h3>Community Activity Summary</h3>
        <p className="vp-card-desc">Synchronized via React Context API (AppContext) across pages.</p>
        <ul className="vp-info-list">
          <li><strong>Saved Open Library Books:</strong> {savedBooks.length}</li>
          <li><strong>Confirmed Calendar RSVPs:</strong> {rsvps.length}</li>
          <li><strong>Custom Hosted Activities:</strong> {customActivities.length}</li>
        </ul>
        <Link to="/volunteer-portal/saved" className="btn-outline vp-card-cta">
          View Saved Items <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

/**
 * Nested Route: /volunteer-portal/passport
 */
export function VolunteerPassportTab({ showToast }) {
  const { pledgedActivities, volunteerRole, preferredCity, pledgeNotes } = useSelector(selectVolunteer);
  const totalHours = useSelector(selectTotalHours);
  const dispatch = useDispatch();

  return (
    <div className="vp-passport-wrap">
      <div className="vp-card">
        <div className="vp-section-head">
          <div>
            <h2>My Volunteer Passport</h2>
            <p>Total Monthly Hours Committed: <strong>{totalHours} hrs/mo</strong></p>
          </div>
          <Link to="/" className="btn-outline">Browse More Roles</Link>
        </div>

        <div className="vp-prefs-grid">
          <label>
            <span>Volunteer Track</span>
            <select
              value={volunteerRole}
              onChange={(e) => dispatch(setVolunteerProfile({ volunteerRole: e.target.value }))}
            >
              {VOLUNTEER_ROLES.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </label>

          <label>
            <span>Preferred City</span>
            <select
              value={preferredCity}
              onChange={(e) => dispatch(setVolunteerProfile({ preferredCity: e.target.value }))}
            >
              {PREFERRED_CITIES.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </label>

          <label>
            <span>Availability Note</span>
            <input
              type="text"
              placeholder="e.g., Weekends 10 AM - 1 PM"
              value={pledgeNotes}
              onChange={(e) => dispatch(setVolunteerProfile({ pledgeNotes: e.target.value }))}
            />
          </label>
        </div>

        {pledgedActivities.length === 0 ? (
          <p className="vp-empty-text">You have no pledged roles yet. Visit the Home page to pledge a role.</p>
        ) : (
          <div className="vp-list-grid">
            {pledgedActivities.map((act) => (
              <div key={act.id} className="vp-list-item">
                <div>
                  <span className="badge-pill badge-gold">{act.category}</span>
                  <h4>{act.title}</h4>
                  <div className="vp-meta-row">
                    <span><Clock size={13} /> {act.hoursPerMonth} hrs/mo</span>
                    <span><MapPin size={13} /> {act.location}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-delete-custom"
                  onClick={() => {
                    dispatch(removePledge(act.id));
                    if (showToast) showToast(`Removed "${act.title}" from Passport.`, 'info');
                  }}
                  aria-label={`Remove ${act.title}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Nested Route: /volunteer-portal/saved
 */
export function VolunteerSavedTab({ showToast }) {
  const { savedBooks, toggleBookmarkBook, rsvps, toggleRSVP, customActivities } = useApp();
  const allEvents = [...sampleCalendarEvents, ...customActivities];
  const rsvpedEvents = allEvents.filter((evt) => rsvps.includes(evt.id));

  return (
    <div className="vp-overview-grid">
      <div className="vp-card">
        <h3><BookOpen size={18} /> Saved Books ({savedBooks.length})</h3>
        {savedBooks.length === 0 ? (
          <p className="vp-empty-text">
            No saved books yet. Search Open Library in the <Link to="/learning-hub">Learning Hub</Link>.
          </p>
        ) : (
          <div className="vp-list-grid">
            {savedBooks.map((book) => (
              <div key={book.key} className="vp-list-item">
                <div>
                  <h4>{book.title}</h4>
                  <span className="vp-meta-sub">
                    {book.author_name ? book.author_name[0] : 'Open Library Author'}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    toggleBookmarkBook(book);
                    if (showToast) showToast(`Removed "${book.title}" from saved books.`, 'info');
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="vp-card">
        <h3><Calendar size={18} /> Confirmed RSVPs ({rsvpedEvents.length})</h3>
        {rsvpedEvents.length === 0 ? (
          <p className="vp-empty-text">
            No upcoming RSVPs. Explore workshops on the <Link to="/activity-calendar">Activity Calendar</Link>.
          </p>
        ) : (
          <div className="vp-list-grid">
            {rsvpedEvents.map((evt) => (
              <div key={evt.id} className="vp-list-item">
                <div>
                  <h4>{evt.title}</h4>
                  <span className="vp-meta-sub">{evt.date} &bull; {evt.location}</span>
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    toggleRSVP(evt.id);
                    if (showToast) showToast(`Cancelled RSVP for "${evt.title}".`, 'info');
                  }}
                >
                  Cancel RSVP
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
