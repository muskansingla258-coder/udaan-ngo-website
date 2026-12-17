import React from 'react';
import { X, BookOpen, Bookmark, BookmarkCheck, ExternalLink, Calendar, Layers, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import './BookDetailModal.css';

/**
 * Book Detail Modal
 * Displays detailed information from Open Library Search API
 */
export default function BookDetailModal({ book, isOpen, onClose, showToast }) {
  const { isBookSaved, toggleBookmarkBook } = useApp();
  useEscapeKey(Boolean(isOpen && book), onClose);

  if (!isOpen || !book) return null;

  const isSaved = isBookSaved(book.key);

  const handleToggleBookmark = () => {
    toggleBookmarkBook(book);
    if (!isSaved) {
      if (showToast) showToast(`"${book.title}" added to your saved resources!`, 'success');
    } else {
      if (showToast) showToast(`"${book.title}" removed from saved resources.`, 'info');
    }
  };

  const coverUrl = book.cover_i 
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` 
    : 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80';

  const authorName = book.author_name ? book.author_name.join(', ') : 'Unknown Author';

  return (
    <div 
      className="modal-backdrop" 
      onClick={onClose} 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="book-modal-title"
    >
      <div className="modal-content book-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="book-modal-grid">
          <div className="book-modal-cover-col">
            <img 
              src={coverUrl} 
              alt={book.title} 
              className="book-modal-cover" 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80';
              }}
            />
          </div>

          <div className="book-modal-info-col">
            <span className="badge-pill badge-gold book-modal-badge">Open Library Resource</span>
            <h2 id="book-modal-title" className="book-modal-title">{book.title}</h2>
            
            <p className="book-modal-author">
              <User size={15} color="#e86014" /> By <strong>{authorName}</strong>
            </p>

            <div className="book-meta-pills">
              {book.first_publish_year && (
                <span className="meta-pill">
                  <Calendar size={13} /> Published {book.first_publish_year}
                </span>
              )}
              {book.edition_count && (
                <span className="meta-pill">
                  <Layers size={13} /> {book.edition_count} Editions
                </span>
              )}
            </div>

            {book.subject && book.subject.length > 0 && (
              <div className="book-subjects-wrap">
                <h4>Subjects & Themes:</h4>
                <div className="subjects-tags-row">
                  {book.subject.slice(0, 6).map((sub, i) => (
                    <span key={i} className="subject-tag">{sub}</span>
                  ))}
                </div>
              </div>
            )}

            <p className="book-academic-note">
              This children's educational reading resource is cataloged by the open-access Open Library database for free public literacy discovery.
            </p>

            <div className="book-modal-actions">
              <button 
                type="button" 
                className={`btn-primary ${isSaved ? 'btn-saved' : ''}`}
                onClick={handleToggleBookmark}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck size={16} /> Saved to Reading List
                  </>
                ) : (
                  <>
                    <Bookmark size={16} /> Bookmark Book
                  </>
                )}
              </button>

              <a 
                href={`https://openlibrary.org${book.key}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-outline btn-openlibrary-link"
              >
                Open Library <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
