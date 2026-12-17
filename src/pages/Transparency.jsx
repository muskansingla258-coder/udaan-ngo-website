import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, FileText, Download, PieChart, BarChart3, 
  Users, CheckCircle2, AlertTriangle, Eye, ArrowRight, Sparkles 
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import ReportPreviewModal from '../components/ReportPreviewModal';
import { 
  fundAllocationBreakdown, 
  programExpenditures, 
  downloadableReports, 
  governanceCouncil 
} from '../data/transparencyData';
import './Transparency.css';

/**
 * Transparency & Reports Page
 * Syllabus Concepts Demonstrated:
 * - Multi-page SPA Navigation (/transparency)
 * - Dynamic data mapping and percentage calculations
 * - Modal composition with simulated file download and toasts
 * - Accessible data presentation with tables and semantic HTML
 */
export default function Transparency({ showToast }) {
  useDocumentTitle('Transparency & Reports');

  const [selectedReport, setSelectedReport] = useState(null);

  const handleDownload = (rep) => {
    if (showToast) {
      showToast(`Downloading "${rep.title}" (${rep.fileSize})...`, 'info');
      setTimeout(() => {
        showToast(`"${rep.title}" downloaded successfully!`, 'success');
      }, 1400);
    }
  };

  return (
    <main className="transparency-page">
      <Breadcrumbs items={[{ label: 'Transparency & Reports' }]} />

      {/* 1. HERO HEADER */}
      <section className="transparency-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">
              <ShieldCheck size={14} /> Open Governance
            </span>
            <h1 className="section-title">Public Trust Through Absolute Transparency</h1>
            <p className="section-subtitle">
              We hold ourselves accountable to every child, parent, volunteer, and donor.
              Inspect our audited fund utilization, program expenditures, and statutory disclosures below.
            </p>
          </div>

          {/* Academic Demonstration Callout */}
          <div className="demo-disclaimer-card">
            <AlertTriangle size={24} color="#e86014" />
            <div className="disclaimer-text">
              <strong>Academic Demonstration Notice:</strong>
              <p>
                All financial figures, allocation ratios, and report summaries presented on this page are illustrative demonstration models developed for the Front End Engineering-II evaluation. No real audited statutory claims are asserted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW FUNDS ARE USED (VISUAL ALLOCATION BREAKDOWN) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Fund Allocation Model</h2>
            <p className="section-subtitle">
              For every ₹100 contributed to Udaan, ₹84 directly finances educational materials, pediatric health vans, and nutritious meals for children.
            </p>
          </div>

          <div className="allocation-visual-wrapper">
            {/* Visual Bar */}
            <div className="allocation-progress-bar">
              {fundAllocationBreakdown.map((item, idx) => (
                <div 
                  key={idx} 
                  className="alloc-segment"
                  style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  title={`${item.category}: ${item.percentage}%`}
                >
                  <span className="alloc-pct-tag">{item.percentage}%</span>
                </div>
              ))}
            </div>

            {/* Allocation Cards */}
            <div className="allocation-cards-grid">
              {fundAllocationBreakdown.map((item, idx) => (
                <div key={idx} className="alloc-card">
                  <div className="alloc-card-top">
                    <span className="alloc-dot" style={{ backgroundColor: item.color }}></span>
                    <span className="alloc-pct-big" style={{ color: item.color }}>{item.percentage}%</span>
                  </div>
                  <h3 className="alloc-cat-title">{item.category}</h3>
                  <p className="alloc-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROGRAM-WISE ACTIVITY & EXPENDITURE TABLE */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Program-Wise Expenditure Summary</h2>
            <p className="section-subtitle">
              Detailed programmatic deployment of resources across our flagship child welfare initiatives.
            </p>
          </div>

          <div className="expenditure-table-wrapper">
            <table className="expenditure-table" aria-label="Program-wise expenditure table">
              <thead>
                <tr>
                  <th>Program Pillar</th>
                  <th>Allocated Budget</th>
                  <th>Share (%)</th>
                  <th>Direct Beneficiaries</th>
                  <th>Key Measurable Outputs</th>
                </tr>
              </thead>
              <tbody>
                {programExpenditures.map((row, idx) => (
                  <tr key={idx}>
                    <td className="program-col-cell">
                      <strong>{row.program}</strong>
                    </td>
                    <td className="amount-cell">{row.allocatedAmount}</td>
                    <td className="pct-cell">
                      <span className="badge-pill badge-orange">{row.percentage}%</span>
                    </td>
                    <td>{row.beneficiaries}</td>
                    <td className="outputs-cell">{row.keyOutputs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. ANNUAL & AUDIT REPORT CARDS */}
      <section className="section-padding bg-white" id="reports">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Downloadable Reports & Audits</h2>
            <p className="section-subtitle">
              Inspect independent statutory balance sheets, programmatic evaluations, and child rights assessments.
            </p>
          </div>

          <div className="reports-cards-grid">
            {downloadableReports.map((rep) => (
              <article key={rep.id} className="report-doc-card">
                <div className="doc-icon-header">
                  <div className="doc-icon-box">
                    <FileText size={32} color="#e86014" />
                  </div>
                  <span className="doc-period-pill">{rep.year}</span>
                </div>

                <h3 className="doc-card-title">{rep.title}</h3>
                <p className="doc-card-auditor">Audited by: {rep.auditor}</p>
                <p className="doc-card-summary">{rep.summary}</p>

                <div className="doc-meta-footer">
                  <span className="doc-size-tag">{rep.fileSize} &bull; {rep.pages}</span>
                  <div className="doc-btn-group">
                    <button 
                      type="button" 
                      className="btn-outline btn-preview-doc"
                      onClick={() => setSelectedReport(rep)}
                    >
                      <Eye size={14} /> Preview
                    </button>
                    <button 
                      type="button" 
                      className="btn-primary btn-download-doc"
                      onClick={() => handleDownload(rep)}
                    >
                      <Download size={14} /> Download
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GOVERNANCE & ETHICAL OVERSIGHT */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Governance & Ethical Oversight Council</h2>
            <p className="section-subtitle">
              Our independent advisory board ensures that child rights protection policies and financial standards are strictly maintained.
            </p>
          </div>

          <div className="governance-grid">
            {governanceCouncil.map((member, idx) => (
              <div key={idx} className="governance-card">
                <div className="gov-icon-avatar">
                  <Users size={24} color="#e86014" />
                </div>
                <h3 className="gov-name">{member.name}</h3>
                <span className="gov-role">{member.role}</span>
                <p className="gov-bg">{member.background}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Preview Modal */}
      <ReportPreviewModal
        report={selectedReport}
        isOpen={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        onDownload={(rep) => {
          setSelectedReport(null);
          handleDownload(rep);
        }}
      />
    </main>
  );
}
