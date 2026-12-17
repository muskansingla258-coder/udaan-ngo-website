import React from 'react';
import { X, MapPin, Quote } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import './StoryDetailModal.css';

/**
 * Story Detail Modal Component (Person 2)
 * Syllabus Concepts:
 * - Component composition & reusable modal UI
 * - Props destructuring
 * - Conditional rendering
 */
export default function StoryDetailModal({ story, isOpen, onClose, onPrev, onNext }) {
  useEscapeKey(Boolean(isOpen && story), onClose);

  if (!isOpen || !story) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="story-modal-title">
      <div className="modal-content story-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="story-modal-image-wrap">
          <img src={story.image} alt={story.title} className="story-modal-img" />
          <span className="story-modal-badge">{story.tag}</span>
        </div>

        <div className="story-modal-body">
          <div className="story-modal-location">
            <MapPin size={16} color="#e86014" />
            <span>{story.location}</span>
          </div>

          <h3 id="story-modal-title" className="story-modal-title">{story.title}</h3>
          
          <blockquote className="story-modal-quote">
            <Quote size={20} className="quote-icon" />
            <p>{story.quote}</p>
          </blockquote>

          <div className="story-modal-text">
            <p className="lead-paragraph">{story.summary}</p>
            <p>{story.fullStory}</p>
          </div>

          <div className="story-modal-footer">
            <div className="story-nav-buttons">
              {onPrev && (
                <button type="button" className="btn-outline btn-story-nav" onClick={onPrev}>
                  &larr; Previous Story
                </button>
              )}
              {onNext && (
                <button type="button" className="btn-outline btn-story-nav" onClick={onNext}>
                  Next Story &rarr;
                </button>
              )}
            </div>
            <button type="button" className="btn-primary" onClick={onClose}>
              Done Reading
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
