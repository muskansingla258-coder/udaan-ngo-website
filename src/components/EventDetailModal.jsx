import React from 'react';
import { X, Calendar, Clock, MapPin, Users, UserCheck, CheckCircle2, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import './EventDetailModal.css';

/**
 * Event Detail Modal
 * Syllabus Concepts:
 * - Controlled Modal dialog
 * - React Context integration (useApp)
 * - Keyboard accessibility (Escape key, ARIA attributes)
 */
export default function EventDetailModal({ event, isOpen, onClose, showToast }) {
  const { isRSVPed, toggleRSVP } = useApp();
  useEscapeKey(Boolean(isOpen && event), onClose);

  if (!isOpen || !event) return null;

  const hasRSVP = isRSVPed(event.id);

  const handleRSVPToggle = () => {
    toggleRSVP(event.id);
    if (!hasRSVP) {
      if (showToast) showToast(`You have RSVP'd for "${event.title}"!`, 'success');
    } else {
      if (showToast) showToast(`RSVP cancelled for "${event.title}".`, 'info');
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      if (showToast) showToast('Event link copied to clipboard!', 'info');
    }
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={onClose} 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="event-modal-title"
    >
      <div className="modal-content event-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="event-modal-header">
          <span className="badge-pill badge-orange event-modal-badge">
            {event.category ? event.category.toUpperCase() : 'COMMUNITY ACTIVITY'}
          </span>
          <h2 id="event-modal-title" className="event-modal-title">{event.title}</h2>
        </div>

        <div className="event-modal-meta-grid">
          <div className="event-meta-cell">
            <Calendar size={18} color="#e86014" />
            <div>
              <strong>Date:</strong>
              <p>{event.date}</p>
            </div>
          </div>

          <div className="event-meta-cell">
            <Clock size={18} color="#e86014" />
            <div>
              <strong>Time:</strong>
              <p>{event.time}</p>
            </div>
          </div>

          <div className="event-meta-cell">
            <MapPin size={18} color="#e86014" />
            <div>
              <strong>Location:</strong>
              <p>{event.location} ({event.mode})</p>
            </div>
          </div>

          <div className="event-meta-cell">
            <Users size={18} color="#e86014" />
            <div>
              <strong>Capacity:</strong>
              <p>{event.registeredCount ? `${event.registeredCount} / ${event.capacity} Registered` : 'Open Community'}</p>
            </div>
          </div>
        </div>

        <div className="event-modal-body">
          <h3>About this Activity</h3>
          <p className="event-desc">{event.description}</p>

          {event.facilitator && (
            <div className="event-facilitator-box">
              <UserCheck size={18} color="#f5a623" />
              <div>
                <strong>Coordinated By:</strong>
                <p>{event.facilitator}</p>
              </div>
            </div>
          )}

          {event.agenda && event.agenda.length > 0 && (
            <div className="event-agenda-section">
              <h4>Activity Agenda</h4>
              <ul className="agenda-list">
                {event.agenda.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} color="#e86014" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="event-modal-footer">
          <button 
            type="button" 
            className={`btn-primary ${hasRSVP ? 'btn-rsvp-active' : ''}`}
            onClick={handleRSVPToggle}
          >
            {hasRSVP ? '✓ RSVP Confirmed (Click to Cancel)' : 'RSVP / Register Interest'}
          </button>

          <button 
            type="button" 
            className="btn-outline btn-share-event"
            onClick={handleShare}
            aria-label="Share event"
          >
            <Share2 size={16} /> Share Event
          </button>
        </div>
      </div>
    </div>
  );
}
