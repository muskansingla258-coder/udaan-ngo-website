import React, { useState } from 'react';
import { X, Briefcase, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { appendToStorageList } from '../utils/formHelpers';
import './JobDetailModal.css';

/**
 * Job Detail & Application Modal Component (Person 3)
 * Syllabus Concepts:
 * - Controlled inputs & form handling
 * - Array rendering (.map for requirements)
 * - State management (viewing requirements vs application success)
 * - Browser storage
 */
export default function JobDetailModal({ job, isOpen, onClose, onApplySuccess }) {
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantResume, setApplicantResume] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEscapeKey(Boolean(isOpen && job), onClose);

  if (!isOpen || !job) return null;

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;

    appendToStorageList('udaan_job_applications', {
      jobId: job.id,
      jobTitle: job.title,
      applicantName,
      applicantEmail,
      applicantResume,
      date: new Date().toISOString()
    });

    setIsSubmitted(true);
    if (onApplySuccess) {
      onApplySuccess(`Application submitted successfully for ${job.title}!`);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantResume('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleClose} role="dialog" aria-modal="true" aria-labelledby="job-modal-title">
      <div className="modal-content job-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="job-modal-header">
              <span className="badge-pill badge-orange">{job.type}</span>
              <h3 id="job-modal-title" className="job-modal-title">{job.title}</h3>
              <div className="job-modal-meta">
                <span><MapPin size={14} /> {job.location}</span>
                <span><Clock size={14} /> {job.experience}</span>
              </div>
            </div>

            <div className="job-modal-section">
              <h4>Role Overview</h4>
              <p>{job.description}</p>
            </div>

            <div className="job-modal-section">
              <h4>Key Requirements</h4>
              <ul className="job-requirements-list">
                {job.requirements.map((req, index) => (
                  <li key={index}>
                    <CheckCircle2 size={16} color="#e86014" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form className="job-apply-form" onSubmit={handleSubmitApplication}>
              <h4>Apply for this Position</h4>
              <div className="form-group">
                <label htmlFor="app-name">Your Full Name *</label>
                <input
                  id="app-name"
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="app-email">Your Email Address *</label>
                <input
                  id="app-email"
                  type="email"
                  required
                  placeholder="aarav@example.com"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="app-portfolio">LinkedIn or Portfolio URL (Optional)</label>
                <input
                  id="app-portfolio"
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={applicantResume}
                  onChange={(e) => setApplicantResume(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary btn-submit-job">
                Submit Application
              </button>
            </form>
          </div>
        ) : (
          <div className="donation-success-view">
            <div className="success-icon-wrap">
              <CheckCircle2 size={56} color="#16a34a" />
            </div>
            <h3>Application Received!</h3>
            <p className="success-msg">
              Thank you for applying for the <strong>{job.title}</strong> role at Udaan Foundation. Our HR & People Operations team will review your profile and reach out via <strong>{applicantEmail}</strong>.
            </p>
            <button type="button" className="btn-primary" onClick={handleClose}>
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
