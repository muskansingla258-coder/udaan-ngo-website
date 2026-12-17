import React, { useState } from 'react';
import { 
  GraduationCap, Download, CheckSquare, Search, 
  TrendingUp, Utensils, HeartHandshake, Users, 
  Activity, ShieldCheck, CheckCircle2, ArrowUpRight,
  Info, BarChart, Calendar, Eye, Sparkles
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import ReportPreviewModal from '../components/ReportPreviewModal';
import { 
  impactMetrics, yearlyGrowthData, sdgGoals, 
  impactReports, impactMethodologies 
} from '../data/impactData';
import './Impact.css';

/**
 * Impact Page (Assigned to Person 3)
 * Syllabus Concepts Demonstrated:
 * - Dynamic data visualization & bar calculations
 * - Simulated File Download event handling & Report Preview Modal
 * - Year-wise interactive tab switcher (useState)
 * - Program comparison metrics and monthly activity cards
 * - CSS Grid & Responsive design
 * - Component composition and modular UI
 */
export default function Impact({ showToast }) {
  useDocumentTitle('Impact Metrics & Reports');

  const maxGrowthValue = 130000;
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedPreviewReport, setSelectedPreviewReport] = useState(null);

  const yearSummaries = {
    '2021': { enrolled: '45,000', meals: '92,000', vans: '140 visits', volunteerHrs: '8,400 hrs' },
    '2022': { enrolled: '68,000', meals: '1,45,000', vans: '280 visits', volunteerHrs: '14,200 hrs' },
    '2023': { enrolled: '92,000', meals: '2,10,000', vans: '420 visits', volunteerHrs: '22,000 hrs' },
    '2024': { enrolled: '1,24,500', meals: '2,90,000', vans: '620 visits', volunteerHrs: '32,500 hrs' },
    '2025 Target': { enrolled: '1,50,000', meals: '3,80,000', vans: '850 visits', volunteerHrs: '45,000 hrs' }
  };

  const handleDownloadReport = (report) => {
    if (showToast) {
      showToast(`Downloading "${report.title}" (${report.fileSize})...`, 'info');
      setTimeout(() => {
        showToast(`"${report.title}" downloaded successfully!`, 'success');
      }, 1500);
    }
  };

  return (
    <main className="impact-page">
      <Breadcrumbs items={[{ label: 'Impact Metrics' }]} />
      {/* 1. HERO SECTION */}
      <section className="impact-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <h1 className="section-title">Measurable Change, Real Lives</h1>
            <p className="section-subtitle">
              We believe in transparent, data-driven humanitarian action. Here is how your support translates into tangible outcomes for children across the region.
            </p>
          </div>

          {/* 2. TOP METRICS GRID */}
          <div className="top-metrics-grid">
            {/* Card 1: Children Impacted (Main Stat) */}
            <div className="metric-card metric-primary">
              <div className="metric-card-header">
                <h3 className="metric-card-title">Children Impacted</h3>
                <p className="metric-card-sub">Total reach across all core programs since 2020.</p>
              </div>
              <div className="metric-big-number">124,500+</div>
              <div className="metric-progress-wrapper">
                <div className="metric-progress-bar">
                  <div className="metric-progress-fill" style={{ width: '85%' }}></div>
                </div>
                <span className="metric-progress-label">85% of 2025 Goal</span>
              </div>
            </div>

            {/* Card 2: In School */}
            <div className="metric-card">
              <div className="metric-icon-small">
                <GraduationCap size={24} color="#f5a623" />
              </div>
              <h3 className="metric-card-title">In School</h3>
              <p className="metric-card-sub">Children actively enrolled in formal education programs.</p>
              <div className="metric-medium-number">45,200</div>
            </div>

            {/* Card 3: Protected from Malnutrition */}
            <div className="metric-card">
              <h3 className="metric-card-title">Protected from Malnutrition</h3>
              <p className="metric-card-sub">Infants and children receiving consistent nutritional support.</p>
              <div className="metric-medium-number">78,000</div>
            </div>

            {/* Card 4: Communities Engaged */}
            <div className="metric-card metric-communities-card">
              <div className="metric-communities-text">
                <h3 className="metric-card-title">Communities Engaged</h3>
                <p className="metric-card-sub">We work at the grassroots level, partnering with local leaders to ensure sustainable change.</p>
                <div className="metric-medium-number highlight-orange">340+ Regions</div>
              </div>
              <div className="metric-map-graphic">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=400&q=80" 
                  alt="Udaan Regional coverage map" 
                  className="regional-map-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. YEARLY GROWTH & DIRECT VS INDIRECT IMPACT */}
      <section className="section-padding bg-white">
        <div className="container growth-split-grid">
          {/* Left Column: Yearly Growth Bar Chart */}
          <div className="growth-chart-card">
            <h2 className="growth-section-title">Yearly Growth</h2>
            <p className="growth-section-sub">Our continuous effort to expand reach year over year.</p>

            <div className="bars-list">
              {yearlyGrowthData.map((item) => {
                const barWidth = `${(item.value / maxGrowthValue) * 100}%`;
                return (
                  <div key={item.year} className="bar-row">
                    <span className="bar-year">{item.year}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: barWidth }}></div>
                    </div>
                    <span className="bar-value">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Direct vs Indirect Impact */}
          <div className="ripple-impact-card">
            <h2 className="growth-section-title">Direct vs Indirect Impact</h2>
            <p className="growth-section-sub">Understanding the ripple effect of our interventions.</p>

            <div className="impact-types-list">
              <div className="impact-type-box direct-impact-box">
                <div className="impact-type-header">
                  <div className="impact-badge-dot direct-dot"></div>
                  <span className="impact-badge-text direct-text">DIRECT IMPACT</span>
                </div>
                <p className="impact-type-desc">
                  Tangible support provided to individuals: nutritious meals served, scholarships awarded, and medical treatments funded.
                </p>
              </div>

              <div className="impact-type-box indirect-impact-box">
                <div className="impact-type-header">
                  <div className="impact-badge-dot indirect-dot"></div>
                  <span className="impact-badge-text indirect-text">INDIRECT IMPACT</span>
                </div>
                <p className="impact-type-desc">
                  Long-term benefits to the community: Improved local economies, heightened health awareness, and generational educational uplift.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. YEAR-WISE IMPACT SUMMARIES (INTERACTIVE SELECTOR) */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Annual Growth Records</span>
            <h2 className="section-title">
              Year-by-Year <span className="highlight">Milestone Progress</span>
            </h2>
            <p className="section-subtitle">
              Inspect our operational scaling across previous financial years and projected 2025 growth targets.
            </p>
          </div>

          {/* Year Tabs */}
          <div className="year-selector-tabs">
            {Object.keys(yearSummaries).map((yr) => (
              <button
                key={yr}
                type="button"
                className={`year-tab-btn ${selectedYear === yr ? 'active' : ''}`}
                onClick={() => setSelectedYear(yr)}
              >
                {yr}
              </button>
            ))}
          </div>

          {/* Year Metric Cards */}
          <div className="year-metrics-cards-grid">
            <div className="ym-card">
              <span className="ym-value">{yearSummaries[selectedYear].enrolled}</span>
              <span className="ym-label">Children Enrolled & Retained</span>
            </div>
            <div className="ym-card">
              <span className="ym-value">{yearSummaries[selectedYear].meals}</span>
              <span className="ym-label">Fortified Meals Distributed</span>
            </div>
            <div className="ym-card">
              <span className="ym-value">{yearSummaries[selectedYear].vans}</span>
              <span className="ym-label">Mobile Clinic Field Deployments</span>
            </div>
            <div className="ym-card">
              <span className="ym-value">{yearSummaries[selectedYear].volunteerHrs}</span>
              <span className="ym-label">Dedicated Volunteer Tutoring Hours</span>
            </div>
          </div>

          <div className="demo-notice-row">
            <Info size={14} />
            <span>Illustrative demonstration figures prepared for Evaluation-II.</span>
          </div>
        </div>
      </section>

      {/* 3C. PROGRAM COMPARISON CHARTS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-gold">Domain Analysis</span>
            <h2 className="section-title">Program Reach Comparison</h2>
            <p className="section-subtitle">Comparative assessment of community reach and target goal achievement by sector.</p>
          </div>

          <div className="program-comparison-grid">
            <div className="prog-comp-card">
              <div className="comp-header">
                <h4>Child Education & Schooling</h4>
                <span className="comp-badge">92% of Annual Target</span>
              </div>
              <p className="comp-reach">45,200 Children Reached</p>
              <div className="comp-bar-track">
                <div className="comp-bar-fill fill-orange" style={{ width: '92%' }}></div>
              </div>
              <p className="comp-note">34 Learning Labs &bull; 180 Remedial Tutors deployed</p>
            </div>

            <div className="prog-comp-card">
              <div className="comp-header">
                <h4>Nutrition & Maternal Care</h4>
                <span className="comp-badge">88% of Annual Target</span>
              </div>
              <p className="comp-reach">78,000 Mothers & Infants Protected</p>
              <div className="comp-bar-track">
                <div className="comp-bar-fill fill-gold" style={{ width: '88%' }}></div>
              </div>
              <p className="comp-note">2,90,000 Fortified meals &bull; 4 Mobile clinic vans</p>
            </div>

            <div className="prog-comp-card">
              <div className="comp-header">
                <h4>Digital Literacy & STEM</h4>
                <span className="comp-badge">74% of Annual Target</span>
              </div>
              <p className="comp-reach">18,500 Teenagers Mentored</p>
              <div className="comp-bar-track">
                <div className="comp-bar-fill fill-green" style={{ width: '74%' }}></div>
              </div>
              <p className="comp-note">16 Solar-Powered Computer Hubs &bull; Coding workshops</p>
            </div>

            <div className="prog-comp-card">
              <div className="comp-header">
                <h4>Child Protection & Rights</h4>
                <span className="comp-badge">80% of Annual Target</span>
              </div>
              <p className="comp-reach">1,200+ Rescued & Rehabilitated</p>
              <div className="comp-bar-track">
                <div className="comp-bar-fill fill-dark" style={{ width: '80%' }}></div>
              </div>
              <p className="comp-note">Anti-child labor vigilance &bull; Safe emergency shelters</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D. MONTHLY ACTIVITY SUMMARIES */}
      <section className="section-padding bg-peach-light">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Continuous Action</span>
            <h2 className="section-title">Monthly Operational Averages</h2>
            <p className="section-subtitle">Consistent grassroots presence delivering predictable outcomes month after month.</p>
          </div>

          <div className="monthly-highlights-grid">
            <div className="monthly-card">
              <span className="m-val">24,000+</span>
              <span className="m-title">Free Hot Meals Served</span>
              <p>Daily micro-nutrient porridge across 28 slum clusters.</p>
            </div>

            <div className="monthly-card">
              <span className="m-val">52</span>
              <span className="m-title">Pediatric Health Screenings</span>
              <p>Conducted via all-terrain mobile clinic vans in remote villages.</p>
            </div>

            <div className="monthly-card">
              <span className="m-val">1,200+</span>
              <span className="m-title">Hours of Remedial Teaching</span>
              <p>Delivered by dedicated college volunteer mentors weekly.</p>
            </div>

            <div className="monthly-card">
              <span className="m-val">1,500+</span>
              <span className="m-title">Books Cataloged & Loaned</span>
              <p>Circulated through our solar learning libraries and book drives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GLOBAL GOALS ALIGNMENT (SDGs) */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Global Goals Alignment</h2>
            <p className="section-subtitle">
              Our work directly contributes to the <strong>United Nations Sustainable Development Goals (SDGs)</strong>, ensuring a structured approach to global betterment.
            </p>
          </div>

          <div className="sdg-cards-grid">
            <div className="sdg-card">
              <div className="sdg-icon-circle sdg-orange">
                <Utensils size={26} color="#d64232" />
              </div>
              <h3 className="sdg-title">Zero Hunger</h3>
              <p className="sdg-desc">SDG Goal 2: End hunger and improve child nutrition.</p>
            </div>

            <div className="sdg-card">
              <div className="sdg-icon-circle sdg-red">
                <GraduationCap size={26} color="#c5192d" />
              </div>
              <h3 className="sdg-title">Quality Education</h3>
              <p className="sdg-desc">SDG Goal 4: Ensure inclusive, equitable schooling.</p>
            </div>

            <div className="sdg-card">
              <div className="sdg-icon-circle sdg-green">
                <HeartHandshake size={26} color="#4c9f38" />
              </div>
              <h3 className="sdg-title">Good Health</h3>
              <p className="sdg-desc">SDG Goal 3: Promote healthy lives & maternal care.</p>
            </div>

            <div className="sdg-card">
              <div className="sdg-icon-circle sdg-blue">
                <Users size={26} color="#dd1367" />
              </div>
              <h3 className="sdg-title">Reduced Inequalities</h3>
              <p className="sdg-desc">SDG Goal 10: Empower marginalized communities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ANNUAL REPORTS & IMPACT RESEARCH */}
      <section className="section-padding bg-white" id="reports">
        <div className="container">
          <div className="transparency-action-banner">
            <div className="transparency-action-text">
              <h2>Annual Reports & Impact Research</h2>
              <p>
                Dive deeper into our educational outcomes, health surveys, and verified field milestones.
                Preview or download our latest programmatic reports to see our sustainable community impact.
              </p>
            </div>

            <div className="report-downloads-col">
              {impactReports.map((rep) => (
                <div key={rep.id} className="report-action-pair">
                  <button
                    type="button"
                    className="report-download-btn"
                    onClick={() => handleDownloadReport(rep)}
                    aria-label={`Download ${rep.title}`}
                  >
                    <span>{rep.title}</span>
                    <Download size={18} />
                  </button>
                  <button
                    type="button"
                    className="report-preview-mini-btn"
                    onClick={() => setSelectedPreviewReport({
                      ...rep,
                      year: '2023-24',
                      auditor: 'K. S. Singhal & Associates, Chartered Accountants',
                      pages: '48 Pages',
                      summary: 'Verified audited outcomes covering enrolled children, retention metrics, and statutory balance sheets.'
                    })}
                    title="Preview report summary"
                    aria-label={`Preview ${rep.title}`}
                  >
                    <Eye size={16} /> Preview
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR METHODOLOGY */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Our Methodology</h2>
            <p className="section-subtitle">
              Data integrity is central to our mission. We employ rigorous tracking and independent audits to ensure every number reported reflects a genuine, lasting impact on a child's life.
            </p>
          </div>

          <div className="impact-methodology-grid">
            <div className="impact-methodology-card">
              <div className="im-icon-box">
                <Search size={24} color="#e86014" />
              </div>
              <h3 className="im-card-title">INDEPENDENT AUDITS</h3>
              <p className="im-card-desc">
                Annual verification by third-party evaluators to confirm program efficacy.
              </p>
            </div>

            <div className="impact-methodology-card">
              <div className="im-icon-box">
                <TrendingUp size={24} color="#e86014" />
              </div>
              <h3 className="im-card-title">REAL-TIME TRACKING</h3>
              <p className="im-card-desc">
                Digital systems deployed in the field for immediate data collection.
              </p>
            </div>

            <div className="impact-methodology-card">
              <div className="im-icon-box">
                <CheckSquare size={24} color="#e86014" />
              </div>
              <h3 className="im-card-title">LONGITUDINAL STUDIES</h3>
              <p className="im-card-desc">
                Tracking children over 5-10 years to measure sustainable outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Report Preview Modal */}
      <ReportPreviewModal
        report={selectedPreviewReport}
        isOpen={Boolean(selectedPreviewReport)}
        onClose={() => setSelectedPreviewReport(null)}
        onDownload={(rep) => {
          setSelectedPreviewReport(null);
          handleDownloadReport(rep);
        }}
      />
    </main>
  );
}
