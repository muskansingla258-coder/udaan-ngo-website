import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { programsData } from '../data/programsData';
import Breadcrumbs from '../components/Breadcrumbs';
import './ProgramDetail.css';

/**
 * ProgramDetail Page (Dynamic Route: /what-we-do/:programId)
 * Syllabus Concepts Demonstrated:
 * - Dynamic routing & `useParams()` hook
 * - Conditional fallback for unknown route parameter
 */
export default function ProgramDetail() {
  const { programId } = useParams();
  const program = programsData.find((p) => p.id === programId);

  useDocumentTitle(program ? program.title : 'Program Not Found');

  if (!program) {
    return (
      <main className="program-detail-page">
        <Breadcrumbs items={[{ label: 'What We Do', path: '/what-we-do' }, { label: 'Not Found' }]} />
        <section className="section-padding">
          <div className="container pd-not-found">
            <h1>Program Not Found</h1>
            <p>No core program matches route parameter <code>{programId}</code>.</p>
            <Link to="/what-we-do" className="btn-primary">
              <ArrowLeft size={16} /> View All Programs
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const otherPrograms = programsData.filter((p) => p.id !== program.id);

  return (
    <main className="program-detail-page">
      <Breadcrumbs
        items={[
          { label: 'What We Do', path: '/what-we-do' },
          { label: program.tag }
        ]}
      />

      <section className="section-padding">
        <div className="container pd-container">
          <Link to="/what-we-do" className="btn-outline pd-back-link">
            <ArrowLeft size={16} /> All Core Programs
          </Link>

          <div className="pd-card">
            <div className="pd-grid">
              <div className="pd-img-wrap">
                <img src={program.image} alt={program.title} className="pd-img" />
              </div>

              <div className="pd-content">
                <span className="badge-pill badge-orange">{program.tag}</span>
                <h1>{program.title}</h1>
                <div className="pd-stats-pill">
                  <Sparkles size={15} /> {program.stats}
                </div>
                <p className="pd-desc">{program.description}</p>
                <p className="pd-details">{program.details}</p>

                <h3>Key Program Pillars</h3>
                <ul className="pd-pillars-list">
                  {program.pillars.map((pillar) => (
                    <li key={pillar}>
                      <CheckCircle2 size={16} color="#e86014" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>

                <div className="pd-cta-row">
                  <Link to="/get-involved" className="btn-primary">
                    Volunteer for {program.tag} <ArrowRight size={16} />
                  </Link>
                  <Link to="/activity-calendar" className="btn-outline">
                    View Related Workshops
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pd-other-section">
            <h2>Explore Other Programs</h2>
            <div className="pd-other-grid">
              {otherPrograms.map((other) => (
                <Link key={other.id} to={`/what-we-do/${other.id}`} className="pd-other-card">
                  <span className="badge-pill badge-gold">{other.tag}</span>
                  <h3>{other.title}</h3>
                  <p>{other.stats}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
