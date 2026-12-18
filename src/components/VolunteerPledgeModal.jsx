import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  X, HeartHandshake, Clock, MapPin, Trash2,
  Sparkles, ShieldCheck, ArrowRight, PlusCircle
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import {
  VOLUNTEER_ROLES,
  PREFERRED_CITIES,
  selectVolunteer,
  selectTotalHours,
  closePledgeModal,
  removePledge,
  clearAllPledges,
  setVolunteerProfile
} from '../store/volunteerSlice';
import { useEscapeKey } from '../hooks/useEscapeKey';
import './VolunteerPledgeModal.css';

/**
 * VolunteerPledgeModal Component
 * Syllabus Concepts Demonstrated:
 * - Global state management via Redux Toolkit (volunteerSlice)
 * - useSelector to read state, useDispatch to send actions, computed total hours selector
 * - Accessible modal UX (Escape key, backdrop click, aria-modal)
 * - Controlled inputs synchronized directly with global persisted store
 */
export default function VolunteerPledgeModal({ showToast }) {
  const {
    isPledgeModalOpen,
    pledgedActivities,
    volunteerRole,
    preferredCity,
    pledgeNotes
  } = useSelector(selectVolunteer);
  const totalHours = useSelector(selectTotalHours);
  const dispatch = useDispatch();

  // useCallback keeps the same function between renders (used by useEscapeKey)
  const handleClose = useCallback(() => dispatch(closePledgeModal()), [dispatch]);

  useEscapeKey(isPledgeModalOpen, handleClose);

  if (!isPledgeModalOpen) return null;

  const handleRemove = (id, title) => {
    dispatch(removePledge(id));
    if (showToast) showToast(`Removed "${title}" from your Volunteer Passport.`, 'info');
  };

  const handleClear = () => {
    dispatch(clearAllPledges());
    if (showToast) showToast('All volunteer pledges cleared.', 'info');
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pledge-modal-title"
    >
      <div className="modal-content pledge-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={handleClose}
          aria-label="Close Volunteer Passport modal"
        >
          <X size={20} />
        </button>

        <div className="pledge-modal-header">
          <span className="badge-pill badge-orange">
            <Sparkles size={13} /> Redux Global Store
          </span>
          <h2 id="pledge-modal-title" className="pledge-modal-title">
            My Volunteer Passport
          </h2>
          <p className="pledge-modal-subtitle">
            Track your pledged volunteer roles and monthly hours across all pages. Changes persist automatically.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="pledge-summary-strip">
          <div className="pledge-stat-box">
            <span className="pledge-stat-val">{pledgedActivities.length}</span>
            <span className="pledge-stat-lbl">Active Pledges</span>
          </div>
          <div className="pledge-stat-box">
            <span className="pledge-stat-val">{totalHours} hrs</span>
            <span className="pledge-stat-lbl">Monthly Commitment</span>
          </div>
          <div className="pledge-stat-box">
            <span className="pledge-stat-val">{preferredCity}</span>
            <span className="pledge-stat-lbl">Preferred Hub</span>
          </div>
        </div>

        {/* Preferences synced to the Redux store */}
        <div className="pledge-prefs-grid">
          <div className="pledge-pref-field">
            <label htmlFor="vp-role">Volunteer Profile</label>
            <select
              id="vp-role"
              value={volunteerRole}
              onChange={(e) => dispatch(setVolunteerProfile({ volunteerRole: e.target.value }))}
            >
              {VOLUNTEER_ROLES.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <div className="pledge-pref-field">
            <label htmlFor="vp-city">Preferred City Hub</label>
            <select
              id="vp-city"
              value={preferredCity}
              onChange={(e) => dispatch(setVolunteerProfile({ preferredCity: e.target.value }))}
            >
              {PREFERRED_CITIES.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="pledge-pref-field pledge-notes-field">
          <label htmlFor="vp-notes">Availability / Focus Note</label>
          <input
            id="vp-notes"
            type="text"
            placeholder="e.g., Available Saturdays 10 AM - 2 PM"
            value={pledgeNotes}
            onChange={(e) => dispatch(setVolunteerProfile({ pledgeNotes: e.target.value }))}
          />
        </div>

        {/* Pledged Activities List */}
        <div className="pledge-list-section">
          <div className="pledge-list-header">
            <h3>Pledged Initiatives ({pledgedActivities.length})</h3>
            {pledgedActivities.length > 0 && (
              <button type="button" className="btn-clear-pledges" onClick={handleClear}>
                Clear All
              </button>
            )}
          </div>

          {pledgedActivities.length === 0 ? (
            <div className="pledge-empty-box">
              <HeartHandshake size={32} color="#a89f98" />
              <p>No volunteer roles pledged yet. Explore initiatives on the Home or Get Involved page!</p>
              <Link to="/" className="btn-outline btn-sm" onClick={handleClose}>
                <PlusCircle size={15} /> Browse Volunteer Roles
              </Link>
            </div>
          ) : (
            <div className="pledge-items-list">
              {pledgedActivities.map((act) => (
                <div key={act.id} className="pledge-item-row">
                  <div className="pledge-item-info">
                    <span className="pledge-cat-tag">{act.category}</span>
                    <h4>{act.title}</h4>
                    <div className="pledge-item-meta">
                      <span><Clock size={12} /> {act.hoursPerMonth} hrs/mo</span>
                      <span><MapPin size={12} /> {act.location}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-remove-pledge"
                    onClick={() => handleRemove(act.id, act.title)}
                    aria-label={`Remove ${act.title}`}
                    title="Remove pledge"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pledge-modal-footer">
          <Link
            to="/volunteer-portal/passport"
            className="btn-outline pledge-portal-link"
            onClick={handleClose}
          >
            <ShieldCheck size={16} /> Open Full Volunteer Portal
          </Link>
          <Link
            to="/get-involved"
            className="btn-primary pledge-apply-link"
            onClick={handleClose}
          >
            Complete Application <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
