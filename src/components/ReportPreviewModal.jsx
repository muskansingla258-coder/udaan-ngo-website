import React from 'react';
import { X, FileText, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import './ReportPreviewModal.css';

/**
 * Report Preview Modal Component
 * Displays summary, verification details, and simulated PDF download
 */
export default function ReportPreviewModal({ report, isOpen, onClose, onDownload }) {
  useEscapeKey(Boolean(isOpen && report), onClose);

  if (!isOpen || !report) return null;

  const handleDownloadClick = () => {
    if (onDownload) {
      onDownload(report);
    }
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={onClose} 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="report-preview-title"
    >
      <div className="modal-content report-preview-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="report-modal-header">
          <div className="report-badge">
            <FileText size={16} color="#e86014" /> Official Public Document
          </div>
          <h2 id="report-preview-title" className="report-modal-title">{report.title}</h2>
          <span className="report-period">Financial Period / Year: {report.year}</span>
        </div>

        <div className="report-meta-box">
          <div className="report-meta-item">
            <strong>Audited / Certified By:</strong>
            <p>{report.auditor}</p>
          </div>
          <div className="report-meta-item">
            <strong>Document Size & Length:</strong>
            <p>{report.fileSize} &bull; {report.pages}</p>
          </div>
        </div>

        <div className="report-summary-box">
          <h3>Executive Summary</h3>
          <p>{report.summary}</p>
        </div>

        <div className="report-highlights-list">
          <h4>Report Highlights & Disclosures:</h4>
          <ul>
            <li>
              <CheckCircle2 size={16} color="#16a34a" />
              <span>Full itemized allocation across Education, Healthcare, and Nutrition</span>
            </li>
            <li>
              <CheckCircle2 size={16} color="#16a34a" />
              <span>Direct beneficiary rosters with child privacy anonymization</span>
            </li>
            <li>
              <CheckCircle2 size={16} color="#16a34a" />
              <span>Statutory balance sheet signed by independent chartered accountants</span>
            </li>
            <li>
              <CheckCircle2 size={16} color="#16a34a" />
              <span>FCRA, 12A, and 80G Indian Income Tax compliance filings</span>
            </li>
          </ul>
        </div>

        <div className="report-demonstration-callout">
          <ShieldCheck size={18} color="#f5a623" />
          <span>Note: This is an illustrative academic sample document for front-end demonstration.</span>
        </div>

        <div className="report-modal-actions">
          <button type="button" className="btn-outline" onClick={onClose}>
            Close Preview
          </button>
          <button 
            type="button" 
            className="btn-primary" 
            onClick={handleDownloadClick}
          >
            <Download size={16} /> Download {report.fileSize}
          </button>
        </div>
      </div>
    </div>
  );
}
