import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, BarChart2, Handshake, CheckCircle2, 
  ArrowRight, Shield, FileText, PieChart, Sparkles,
  BookOpen, Target, Activity, ChevronDown, ChevronUp, Layers, Compass
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import { programsData, methodologyPillars, timelineMilestones } from '../data/programsData';
import './WhatWeDo.css';

/**
 * What We Do Page (Assigned to Person 2)
 * Syllabus Concepts Demonstrated:
 * - Component-based architecture & Breadcrumbs
 * - Rendering lists with unique keys
 * - useState for active program selection & FAQ accordion
 * - Program journey lifecycle timeline & related program switchers
 * - CSS Grid & Responsive media queries
 * - Accessibility and Semantic HTML5 tags
 */
export default function WhatWeDo({ onOpenDonate }) {
  useDocumentTitle('What We Do');
  const [selectedProgram, setSelectedProgram] = useState(programsData[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const programFaqs = [
    {
      q: 'How does Udaan identify out-of-school children for these programs?',
      a: 'Our field coordinators work with local anganwadi workers, municipal schools, and ward councillors to conduct comprehensive household surveys in slum settlements and rural hamlets.'
    },
    {
      q: 'What is the duration of a typical bridge learning program?',
      a: 'The bridge curriculum ranges from 6 to 12 months, depending on how many years of schooling the child has missed, focusing intensively on foundational literacy and arithmetic.'
    },
    {
      q: 'How do you ensure girl children remain in school long-term?',
      a: 'We provide specialized girl child scholarships, safe sanitation counseling, parent engagement circles, and digital coding mentorship to overcome gender-based dropout rates.'
    }
  ];

  return (
    <main className="what-we-do-page">
      <Breadcrumbs items={[{ label: 'What We Do' }]} />

      {/* 1. HERO SECTION */}
      <section className="wwd-hero-section">
        <div className="container wwd-hero-container">
          <div className="wwd-hero-text">
            <h1 className="wwd-hero-title">
              Empowering Flight <br />
              <span className="highlight-text">Through Action</span>
            </h1>
            <p className="wwd-hero-subtitle">
              We focus on holistic development, ensuring every child has access to quality education,
              essential healthcare, and a safe environment to thrive.
            </p>
            <div className="wwd-hero-cta">
              <Link 
                to="/get-involved" 
                className="btn-primary"
              >
                Volunteer With Us <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="wwd-hero-image-wrap">
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80" 
              alt="Indian school children reading together in a bright classroom" 
              className="wwd-hero-img"
            />
          </div>
        </div>
      </section>

      {/* 2. OUR CORE PROGRAMS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Our Core Programs</h2>
            <p className="section-subtitle">
              Targeted, multifaceted interventions designed to address systemic barriers to child well-being.
            </p>
          </div>

          {/* Program Cards Grid */}
          <div className="core-programs-grid">
            {programsData.map((prog) => (
              <article 
                key={prog.id} 
                className={`core-program-card ${selectedProgram.id === prog.id ? 'active-program' : ''}`}
                onClick={() => setSelectedProgram(prog)}
              >
                <div className="core-program-img-wrap">
                  <img src={prog.image} alt={prog.title} className="core-program-img" loading="lazy" />
                  <span className="badge-pill badge-orange core-program-tag">{prog.tag}</span>
                </div>

                <div className="core-program-body">
                  <h3 className="core-program-title">{prog.title}</h3>
                  <p className="core-program-desc">{prog.description}</p>
                  
                  <div className="core-program-stats">
                    <strong>Reach:</strong> {prog.stats}
                  </div>

                  <div className="core-program-pillars">
                    {prog.pillars.map((pillar, idx) => (
                      <span key={idx} className="pillar-tag">
                        <CheckCircle2 size={12} color="#e86014" /> {pillar}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <Link 
                      to={`/what-we-do/${prog.id}`}
                      className="btn-primary program-action-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Program Details <ArrowRight size={14} />
                    </Link>
                    <Link 
                      to="/get-involved" 
                      className="btn-outline program-action-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Volunteer
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR METHODOLOGY */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Our Methodology</h2>
            <p className="section-subtitle">
              A systematic, community-first approach to creating sustainable, long-term impact in the lives of children.
            </p>
          </div>

          <div className="methodology-grid">
            {methodologyPillars.map((item) => (
              <div key={item.id} className="methodology-card">
                <div className="methodology-icon-box">
                  {item.icon === 'Users' && <Users size={28} color="#ffffff" />}
                  {item.icon === 'BarChart2' && <BarChart2 size={28} color="#ffffff" />}
                  {item.icon === 'Handshake' && <Handshake size={28} color="#ffffff" />}
                  {item.icon === 'CheckCircle2' && <CheckCircle2 size={28} color="#ffffff" />}
                </div>
                <h3 className="methodology-card-title">{item.title}</h3>
                <p className="methodology-card-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR JOURNEY OF IMPACT (TIMELINE) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Our Journey of Impact</h2>
            <p className="section-subtitle">
              Over a decade of measured transformation, institutional partnerships, and expanding grassroots footprint.
            </p>
          </div>

          <div className="timeline-grid">
            {timelineMilestones.map((milestone) => (
              <div key={milestone.year} className="timeline-card">
                <span className="timeline-year">{milestone.year}</span>
                <h3 className="timeline-title">{milestone.title}</h3>
                <p className="timeline-desc">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMMITMENT TO TRANSPARENCY */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="transparency-banner-card">
            <div className="transparency-content-col">
              <h2 className="transparency-heading">Commitment to Child Welfare & Accountability</h2>
              <p className="transparency-text">
                We believe that community trust is the cornerstone of child welfare. Our educational initiatives and health programs are monitored continuously through rigorous field assessments, ensuring safety, dignity, and measurable educational outcomes for every child.
              </p>
              
              <div className="transparency-badges-row">
                <div className="t-badge">
                  <CheckCircle2 size={16} color="#e86014" />
                  <span>Field Verified</span>
                </div>
                <div className="t-badge">
                  <FileText size={16} color="#e86014" />
                  <span>Child Safeguarding</span>
                </div>
                <div className="t-badge">
                  <PieChart size={16} color="#e86014" />
                  <span>Quality Education</span>
                </div>
              </div>
            </div>

            <div className="transparency-badge-box">
              <div className="shield-graphic-wrap">
                <Shield size={48} color="#e86014" />
                <Sparkles size={20} className="sparkle-icon" color="#f5a623" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROGRAM DEEP-DIVE (EXPANDABLE INFORMATION) */}
      <section className="section-padding bg-white" id="program-details">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">In-Depth Framework</span>
            <h2 className="section-title">
              Detailed Scope: <span className="highlight">{selectedProgram.title}</span>
            </h2>
            <p className="section-subtitle">
              Click any program card above to inspect its granular operational objectives, field activities, and verified outcome indicators.
            </p>
          </div>

          <div className="program-deepdive-grid">
            <div className="deepdive-col">
              <div className="deepdive-card">
                <div className="deepdive-icon">
                  <Target size={22} color="#e86014" />
                </div>
                <h3>Strategic Objectives</h3>
                <p>{selectedProgram.details}</p>
                <ul className="deepdive-list">
                  <li><CheckCircle2 size={16} color="#16a34a" /> Reduce dropout and absenteeism by 70% in target districts</li>
                  <li><CheckCircle2 size={16} color="#16a34a" /> Establish community-governed parent-teacher oversight circles</li>
                  <li><CheckCircle2 size={16} color="#16a34a" /> Bridge digital and experiential learning divides</li>
                </ul>
              </div>
            </div>

            <div className="deepdive-col">
              <div className="deepdive-card">
                <div className="deepdive-icon">
                  <Activity size={22} color="#e86014" />
                </div>
                <h3>Ground Activities & Implementation</h3>
                <p>Delivered on the ground through daily mobile van schedules, evening tuition hubs, and maternal workshops.</p>
                <div className="pillars-badge-wrap">
                  {selectedProgram.pillars.map((pillar, idx) => (
                    <span key={idx} className="pillar-bubble">
                      <CheckCircle2 size={14} color="#e86014" /> {pillar}
                    </span>
                  ))}
                </div>
                <div className="demographic-callout">
                  <strong>Target Demographic:</strong> Ages 3–16, adolescent girls, first-generation learners, and migrant families.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROGRAM JOURNEY LIFECYCLE */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-gold">The Transformation Path</span>
            <h2 className="section-title">A Child’s Program Journey</h2>
            <p className="section-subtitle">
              How a child progresses from vulnerability to confidence, literacy, and graduation.
            </p>
          </div>

          <div className="program-journey-grid">
            <div className="journey-card">
              <span className="journey-step-tag">Phase 01</span>
              <h3>Grassroots Identification</h3>
              <p>Volunteers identify children working or out of school through neighborhood baseline surveys.</p>
            </div>

            <div className="journey-card">
              <span className="journey-step-tag">Phase 02</span>
              <h3>Bridge Preparation</h3>
              <p>Enrollment in remedial classes for 6-9 months to catch up on fundamental reading and numeracy.</p>
            </div>

            <div className="journey-card">
              <span className="journey-step-tag">Phase 03</span>
              <h3>Formal Mainstreaming</h3>
              <p>Seamless admission into accredited government schools with school bags, uniforms, and books.</p>
            </div>

            <div className="journey-card">
              <span className="journey-step-tag">Phase 04</span>
              <h3>Long-Term Mentorship</h3>
              <p>Weekly check-ins, digital literacy labs, nutrition tracking, and secondary education scholarships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PROGRAM FAQS (ACCORDION) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Frequently Asked Questions About Our Programs</h2>
          </div>

          <div className="wwd-faqs-container">
            {programFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`wwd-faq-card ${isOpen ? 'active' : ''}`}>
                  <button 
                    type="button" 
                    className="wwd-faq-btn"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <div className="wwd-faq-icon">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="wwd-faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. RELATED COMMUNITY INITIATIVES */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Explore Related Initiatives</h2>
            <p className="section-subtitle">Connect with upcoming workshops, discover reading materials, or fund an urgent drive.</p>
          </div>

          <div className="related-initiatives-grid">
            <div className="rel-card">
              <Compass size={28} color="#e86014" />
              <h3>Activity Calendar</h3>
              <p>Browse weekend workshops, free health camps, and volunteer orientations.</p>
              <Link to="/activity-calendar" className="rel-link">
                View Calendar <ArrowRight size={14} />
              </Link>
            </div>

            <div className="rel-card">
              <BookOpen size={28} color="#e86014" />
              <h3>Learning Hub</h3>
              <p>Search open-access children's literature on Open Library and test your knowledge with quizzes.</p>
              <Link to="/learning-hub" className="rel-link">
                Open Learning Hub <ArrowRight size={14} />
              </Link>
            </div>

            <div className="rel-card">
              <Heart size={28} color="#e86014" />
              <h3>Get Involved</h3>
              <p>Join as a weekend teacher, student mentor, or community outreach volunteer.</p>
              <Link to="/get-involved" className="rel-link">
                Volunteer Opportunities <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
