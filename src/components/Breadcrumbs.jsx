import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import './Breadcrumbs.css';

/**
 * Reusable Breadcrumbs Component
 * Syllabus Concepts:
 * - Reusable UI component with Props
 * - Accessible semantic navigation (<nav aria-label="Breadcrumb">, <ol>, <li>)
 * - Microdata / Screen-reader friendly structure
 */
export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs-nav" aria-label="Breadcrumb">
      <div className="container">
        <ol className="breadcrumbs-list">
          <li className="breadcrumb-item">
            <Link to="/" className="breadcrumb-link" aria-label="Home">
              <Home size={14} />
              <span>Home</span>
            </Link>
          </li>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={idx} className="breadcrumb-item">
                <ChevronRight size={14} className="breadcrumb-separator" aria-hidden="true" />
                {isLast || !item.link ? (
                  <span className="breadcrumb-current" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.link} className="breadcrumb-link">
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
