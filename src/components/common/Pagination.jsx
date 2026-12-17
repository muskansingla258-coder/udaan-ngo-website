import React, { memo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pagination.css';

/**
 * Reusable Pagination Component
 * 
 * Demonstrates:
 * - Pagination algorithms (page calculations, sibling range, ellipsis)
 * - Accessible navigation (aria-label, aria-current)
 * - Performance optimization via React.memo
 */
function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  totalItems,
  pageSize,
  className = ''
}) {
  if (totalPages <= 1) return null;

  // Build page numbers with ellipsis window
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  const pages = getPageNumbers();

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  const startItem = totalItems && pageSize ? (currentPage - 1) * pageSize + 1 : null;
  const endItem = totalItems && pageSize ? Math.min(currentPage * pageSize, totalItems) : null;

  return (
    <nav className={`pagination-container ${className}`} aria-label="Pagination Navigation">
      {totalItems !== undefined && (
        <div className="pagination-info">
          Showing <strong>{startItem}</strong> - <strong>{endItem}</strong> of <strong>{totalItems}</strong> items
        </div>
      )}

      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-btn pagination-nav-btn"
          onClick={handlePrev}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
        >
          <ChevronLeft size={18} />
          <span className="nav-btn-text">Previous</span>
        </button>

        <div className="pagination-numbers">
          {pages.map((p, idx) =>
            p === '...' ? (
              <span key={`dots-${idx}`} className="pagination-ellipsis">
                &hellip;
              </span>
            ) : (
              <button
                key={p}
                type="button"
                className={`pagination-btn pagination-num-btn ${currentPage === p ? 'active' : ''}`}
                onClick={() => onPageChange(p)}
                aria-current={currentPage === p ? 'page' : undefined}
                aria-label={`Page ${p}`}
              >
                {p}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className="pagination-btn pagination-nav-btn"
          onClick={handleNext}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
        >
          <span className="nav-btn-text">Next</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </nav>
  );
}

export default memo(Pagination);
