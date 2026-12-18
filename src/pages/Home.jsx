import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, ArrowRight, ChevronDown, ChevronUp, Shield, Award, CheckCircle2,
  User, Users, Globe, Building2, BookOpen, Utensils, ShieldAlert, Laptop,
  Activity, Home as HomeIcon, Calendar, MapPin, Info
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSelector, useDispatch } from 'react-redux';
import { selectPledgedActivities, togglePledge, openPledgeModal } from '../store/volunteerSlice';
import { programsData } from '../data/programsData';
import { homeImpactStories } from '../data/storiesData';
import { sampleCalendarEvents } from '../data/calendarData';
import './Home.css';

/**
 * Home Page (Assigned to Person 1)
 * Syllabus Concepts Demonstrated:
 * - React Component architecture & JSX
 * - Custom Hooks (useDocumentTitle)
 * - useState for Interactive Accordion and Newsletter
 * - Controlled input with event handling
 * - Array .map() rendering with unique keys
 * - Semantic HTML5 (<main>, <section>, <article>)
 * - Browser Storage (localStorage)
 */
export default function Home({ onOpenDonate, showToast }) {
  useDocumentTitle('Home');
  // Redux: pledged roles from the store + dispatch for actions
  const pledgedActivities = useSelector(selectPledgedActivities);
  const dispatch = useDispatch();
  const isPledged = (id) => pledgedActivities.some((item) => item.id === id);

  // State for Accordion expand/collapse
  const [expandedStoryId, setExpandedStoryId] = useState(homeImpactStories[0]?.id || null);
  
  // State for Join the Movement Newsletter
  const [bannerEmail, setBannerEmail] = useState('');

  const volunteerInitiatives = [
    {
      id: 'v-act-reading',
      title: 'Foundational Reading Mentor',
      hoursPerMonth: 8,
      category: 'Education',
      desc: 'Guide 4 young children through illustrated storybooks and basic alphabet phonics every weekend.',
      popular: false
    },
    {
      id: 'v-act-school-kit',
      title: 'Backpack & STEM Drive Assistant',
      hoursPerMonth: 6,
      category: 'Community',
      desc: 'Sort, pack, and distribute school supply kits and reading materials to rural learning centers.',
      popular: true
    },
    {
      id: 'v-act-nutrition',
      title: 'Nutritional Meal Support',
      hoursPerMonth: 10,
      category: 'Healthcare',
      desc: 'Help prepare and serve fortified morning millet meals and clean water across local shelters.',
      popular: false
    },
    {
      id: 'v-act-digital',
      title: 'Digital Literacy & Coding Tutor',
      hoursPerMonth: 8,
      category: 'Digital Labs',
      desc: 'Teach fundamental computer skills and visual Scratch coding to middle-school girls in our lab.',
      popular: false
    }
  ];

  const toggleAccordion = (id) => {
    setExpandedStoryId((prev) => (prev === id ? null : id));
  };

  const handleBannerSubscribe = (e) => {
    e.preventDefault();
    if (!bannerEmail || !bannerEmail.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    try {
      const subscribers = JSON.parse(localStorage.getItem('udaan_newsletter') || '[]');
      if (!subscribers.includes(bannerEmail)) {
        subscribers.push(bannerEmail);
        localStorage.setItem('udaan_newsletter', JSON.stringify(subscribers));
      }
      showToast('Welcome to the movement! Thank you for subscribing.', 'success');
      setBannerEmail('');
    } catch (err) {
      console.error(err);
      showToast('Subscribed successfully!', 'success');
    }
  };

  return (
    <main className="home-page">
      {/* 1. HERO SECTION */}
      <section className="home-hero">
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Let's ensure <br />
              <span className="hero-highlight">happy childhoods</span> for <br />
              India's children
            </h1>
            <p className="hero-subtitle">
              Across the country, every day millions of children face hardships.
              You can change their lives today. Be their champion for change.
            </p>
            <div className="hero-actions">
              <Link 
                to="/get-involved" 
                className="btn-primary hero-btn"
              >
                Volunteer to Change a Child's Life <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW DO YOU WANT TO HELP CHILDREN TODAY? */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">
              How do you want to <span className="highlight">help children</span> today?
            </h2>
            <p className="section-subtitle">
              Comprehensive care and direct human-being programs addressing child welfare at its roots.
            </p>
          </div>

          <div className="program-cards-grid">
            {programsData.map((prog) => (
              <article key={prog.id} className="program-card">
                <div className="program-card-img-wrap">
                  <img src={prog.image} alt={prog.title} className="program-img" loading="lazy" />
                  <span className="program-tag-badge">
                    <Heart size={12} fill="#e86014" color="#e86014" /> {prog.tag}
                  </span>
                </div>
                <div className="program-card-body">
                  <h3 className="program-card-title">{prog.title}</h3>
                  <p className="program-card-text">{prog.description}</p>
                  <Link 
                    to="/what-we-do" 
                    className="program-donate-link"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH AT ALL LEVELS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">
              Our approach is modeled around bringing change <span className="highlight">at all levels</span>
            </h2>
            <p className="section-subtitle">
              Child-centered holistic development requires multi-stakeholder collaboration:
              from individual homes to community-wide advocacy and governance partnerships.
            </p>
          </div>

          <div className="levels-grid">
            <div className="level-card">
              <div className="level-icon-wrap">
                <User size={24} color="#e86014" />
              </div>
              <h3 className="level-title">Child</h3>
              <p className="level-desc">Direct learning kits, nutrition packs, and emotional safe-havens.</p>
            </div>

            <div className="level-card">
              <div className="level-icon-wrap">
                <Users size={24} color="#e86014" />
              </div>
              <h3 className="level-title">Community</h3>
              <p className="level-desc">Empowering local parents, teachers, and panchayats for self-reliance.</p>
            </div>

            <div className="level-card">
              <div className="level-icon-wrap">
                <Globe size={24} color="#e86014" />
              </div>
              <h3 className="level-title">Public</h3>
              <p className="level-desc">Mobilizing citizen awareness on children's rights and equality.</p>
            </div>

            <div className="level-card">
              <div className="level-icon-wrap">
                <Building2 size={24} color="#e86014" />
              </div>
              <h3 className="level-title">Government</h3>
              <p className="level-desc">Engaging public administration for sustainable policy reforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. IMPACT STORIES (ACCORDION) */}
      <section className="section-padding bg-peach-light">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">
              Impact <span className="highlight">Stories</span>
            </h2>
            <p className="section-subtitle">
              Real transformations powered by your generous support and commitment.
            </p>
          </div>

          <div className="accordion-wrap">
            {homeImpactStories.map((story) => {
              const isExpanded = expandedStoryId === story.id;
              return (
                <div key={story.id} className={`accordion-item ${isExpanded ? 'active' : ''}`}>
                  <button 
                    type="button" 
                    className="accordion-header"
                    onClick={() => toggleAccordion(story.id)}
                    aria-expanded={isExpanded}
                  >
                    <div className="accordion-header-text">
                      <h4>{story.title}</h4>
                      <p className="accordion-sub">{story.subtitle}</p>
                    </div>
                    <div className="accordion-icon">
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="accordion-body">
                      <p>{story.content}</p>
                      <Link to="/our-stories" className="story-read-link">
                        Read more full stories <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHILDREN? (SPLIT SECTION) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="split-grid">
            <div className="split-image-col">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80" 
                alt="Happy Indian children running outdoors" 
                className="split-img"
                loading="lazy"
              />
            </div>
            <div className="split-content-col">
              <h2 className="section-title text-left">
                Why <span className="highlight">Children?</span>
              </h2>
              <p className="split-text">
                Children represent 100% of our future. When you educate a child, protect them from malnutrition, and give them a nurturing environment, you break the generational cycle of poverty.
              </p>
              <p className="split-text">
                Udaan's grassroots interventions target the most critical years of child development (ages 3–16), ensuring lifelong foundations in cognitive learning, health, and dignity.
              </p>
              <Link to="/our-stories" className="split-cta-link">
                MEET OUR REAL HEROES <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUST & TRANSPARENCY */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">
              Trust & <span className="highlight">Transparency</span>
            </h2>
          </div>

          <div className="trust-grid">
            <div className="trust-card">
              <div className="trust-icon-box">
                <Shield size={28} color="#f5a623" />
              </div>
              <h3 className="trust-title">Most Trusted NGO</h3>
              <p className="trust-desc">Peer-reviewed governance and verified field impact tracking.</p>
            </div>

            <div className="trust-card">
              <div className="trust-icon-box">
                <Award size={28} color="#f5a623" />
              </div>
              <h3 className="trust-title">GuideStar Platinum</h3>
              <p className="trust-desc">Highest level of transparency in financial & operational reporting.</p>
            </div>

            <div className="trust-card">
              <div className="trust-icon-box">
                <CheckCircle2 size={28} color="#f5a623" />
              </div>
              <h3 className="trust-title">Top 100 Nonprofits</h3>
              <p className="trust-desc">Recognized nationally for excellence in child rights and welfare.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUOTE SECTION */}
      <section className="quote-section">
        <div className="container">
          <div className="quote-card">
            <span className="quote-mark quote-start">“</span>
            <p className="quote-text">
              If we all do something, then together there is no problem that we cannot solve!
            </p>
            <div className="quote-divider"></div>
            <h4 className="quote-author">Ripan Kapur</h4>
            <p className="quote-role">Founder, Child Rights and You (CRY) / Guiding Vision</p>
            <span className="quote-mark quote-end">”</span>
          </div>
        </div>
      </section>

      {/* 8. IMPACT YOU HELPED ACHIEVE */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="stats-gradient-box">
            <h3 className="stats-box-title">
              Impact <span className="highlight-dark">YOU</span> helped achieve
            </h3>
            <div className="stats-numbers-grid">
              <div className="stat-item">
                <span className="stat-big-number">23M+</span>
                <span className="stat-label">Children Impacted</span>
              </div>
              <div className="stat-item">
                <span className="stat-big-number">91%</span>
                <span className="stat-label">District Coverage</span>
              </div>
              <div className="stat-item">
                <span className="stat-big-number">96%</span>
                <span className="stat-label">Program Fund Utilization</span>
              </div>
              <div className="stat-item">
                <span className="stat-big-number">90%</span>
                <span className="stat-label">Girl Child Retention</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION A: MISSION IN NUMBERS */}
      <section className="section-padding bg-light mission-numbers-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Grassroots Footprint</span>
            <h2 className="section-title">
              Our Mission <span className="highlight">in Numbers</span>
            </h2>
            <p className="section-subtitle">
              Through consistent community presence and community partnership, we turn small daily efforts into lifelong outcomes.
            </p>
          </div>

          <div className="mission-stats-grid">
            <div className="m-stat-card">
              <span className="m-stat-number">45,200+</span>
              <h3 className="m-stat-title">Children Supported</h3>
              <p className="m-stat-desc">Enrolled in formal schools and evening remedial centers.</p>
            </div>

            <div className="m-stat-card">
              <span className="m-stat-number">3,400+</span>
              <h3 className="m-stat-title">Learning Sessions</h3>
              <p className="m-stat-desc">Interactive reading, STEM labs, and life skills workshops held.</p>
            </div>

            <div className="m-stat-card">
              <span className="m-stat-number">2,400+</span>
              <h3 className="m-stat-title">Active Volunteers</h3>
              <p className="m-stat-desc">College students and young professionals mentoring weekly.</p>
            </div>

            <div className="m-stat-card">
              <span className="m-stat-number">34</span>
              <h3 className="m-stat-title">Community Centers</h3>
              <p className="m-stat-desc">Operating safe learning spaces across rural and urban slums.</p>
            </div>
          </div>

          <div className="demo-data-note">
            <Info size={14} />
            <span>Note: Displayed metrics represent illustrative demonstration data for Evaluation-II.</span>
          </div>
        </div>
      </section>

      {/* SECTION B: OUR FOCUS AREAS (6 REUSABLE CARDS) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Holistic Child Care</span>
            <h2 className="section-title">
              Our <span className="highlight">Focus Areas</span>
            </h2>
            <p className="section-subtitle">
              Addressing the multifaceted challenges children encounter across health, learning, protection, and family resilience.
            </p>
          </div>

          <div className="focus-areas-grid">
            <article className="focus-card">
              <div className="focus-icon-circle">
                <BookOpen size={24} color="#e86014" />
              </div>
              <h3 className="focus-title">Child Education</h3>
              <p className="focus-desc">Bridge learning centers and foundational literacy to reintegrate dropouts into formal schools.</p>
              <Link to="/what-we-do" className="focus-link">
                Learn more <ArrowRight size={14} />
              </Link>
            </article>

            <article className="focus-card">
              <div className="focus-icon-circle">
                <Utensils size={24} color="#e86014" />
              </div>
              <h3 className="focus-title">Nutrition Awareness</h3>
              <p className="focus-desc">Combating malnutrition with fortified daily meals, iron supplements, and maternal diet counseling.</p>
              <Link to="/learning-hub" className="focus-link">
                Nutrition guides <ArrowRight size={14} />
              </Link>
            </article>

            <article className="focus-card">
              <div className="focus-icon-circle">
                <ShieldAlert size={24} color="#e86014" />
              </div>
              <h3 className="focus-title">Child Safety</h3>
              <p className="focus-desc">Safe-touch awareness, child abuse prevention protocols, and psychosocial rehabilitation support.</p>
              <Link to="/learning-hub" className="focus-link">
                Safety resources <ArrowRight size={14} />
              </Link>
            </article>

            <article className="focus-card">
              <div className="focus-icon-circle">
                <Laptop size={24} color="#e86014" />
              </div>
              <h3 className="focus-title">Digital Literacy</h3>
              <p className="focus-desc">Equipping community youth with computer literacy, coding fundamentals, and smart cyber hygiene.</p>
              <Link to="/learning-hub" className="focus-link">
                Open Library books <ArrowRight size={14} />
              </Link>
            </article>

            <article className="focus-card">
              <div className="focus-icon-circle">
                <Activity size={24} color="#e86014" />
              </div>
              <h3 className="focus-title">Healthcare Awareness</h3>
              <p className="focus-desc">Doorstep pediatric diagnostic vans, immunizations, and routine dental and vision health checkups.</p>
              <Link to="/what-we-do" className="focus-link">
                Health initiatives <ArrowRight size={14} />
              </Link>
            </article>

            <article className="focus-card">
              <div className="focus-icon-circle">
                <HomeIcon size={24} color="#e86014" />
              </div>
              <h3 className="focus-title">Family Support</h3>
              <p className="focus-desc">Empowering mothers with financial literacy, livelihood training, and government scheme linkages.</p>
              <Link to="/get-involved" className="focus-link">
                Join as volunteer <ArrowRight size={14} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION C: HOW YOUR ACTION HELPS */}
      <section className="section-padding bg-peach-light">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-gold">Community Action</span>
            <h2 className="section-title">
              Contribute Your <span className="highlight">Time & Skills</span>
            </h2>
            <p className="section-subtitle">
              Directly empower a child with reading mentorship, balanced meals, and digital literacy. Explore our open volunteer opportunities.
            </p>
          </div>

          <div className="support-tiers-grid">
            {volunteerInitiatives.map((item) => {
              const pledged = isPledged(item.id);
              return (
                <div key={item.id} className={`support-tier-card ${item.popular ? 'popular-tier' : ''}`}>
                  {item.popular && <div className="popular-ribbon">Most Needed</div>}
                  <span className="tier-badge">{item.hoursPerMonth} hrs/mo</span>
                  <h3 className="support-tier-title">{item.title}</h3>
                  <p className="support-tier-desc">{item.desc}</p>
                  <button
                    type="button"
                    className={`btn-support-tier ${pledged ? 'btn-outline' : 'btn-primary'}`}
                    onClick={() => {
                      // If it was not pledged before, this click adds it
                      const added = !pledged;
                      dispatch(togglePledge({
                        id: item.id,
                        title: item.title,
                        category: item.category,
                        hoursPerMonth: item.hoursPerMonth,
                        location: 'Local Udaan Hub'
                      }));
                      if (showToast) {
                        showToast(
                          added
                            ? `Added "${item.title}" to your Volunteer Passport!`
                            : `Removed "${item.title}" from your Volunteer Passport.`,
                          added ? 'success' : 'info'
                        );
                      }
                    }}
                  >
                    {pledged ? '✓ Pledged in Passport' : 'Pledge This Role'}
                  </button>
                  {pledged && (
                    <button
                      type="button"
                      className="btn-link-subtle"
                      style={{ marginTop: '8px', fontSize: '0.82rem', fontWeight: 700, color: '#e86014' }}
                      onClick={() => dispatch(openPledgeModal())}
                    >
                      View Passport &rarr;
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D: OUR WORK PROCESS (6-STEP RESPONSIVE TIMELINE) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Methodology</span>
            <h2 className="section-title">
              Our <span className="highlight">Work Process</span>
            </h2>
            <p className="section-subtitle">
              A structured, community-tested 6-step lifecycle ensuring sustainable transformation for every child.
            </p>
          </div>

          <div className="work-process-timeline">
            <div className="process-step">
              <div className="step-circle">1</div>
              <h3 className="step-title">Identify Needs</h3>
              <p className="step-desc">Doorstep baseline surveys mapping out-of-school children and acute nutritional vulnerabilities.</p>
            </div>

            <div className="process-step">
              <div className="step-circle">2</div>
              <h3 className="step-title">Connect with Families</h3>
              <p className="step-desc">In-depth counseling with parents to address economic and social hurdles to regular schooling.</p>
            </div>

            <div className="process-step">
              <div className="step-circle">3</div>
              <h3 className="step-title">Plan Support</h3>
              <p className="step-desc">Designing individual learning plans, health diagnostic schedules, and mentor assignments.</p>
            </div>

            <div className="process-step">
              <div className="step-circle">4</div>
              <h3 className="step-title">Arrange Resources</h3>
              <p className="step-desc">Distributing study kits, uniforms, nutritional supplements, and digital learning devices.</p>
            </div>

            <div className="process-step">
              <div className="step-circle">5</div>
              <h3 className="step-title">Conduct Activities</h3>
              <p className="step-desc">Daily remedial classes, mobile health van checkups, and creative arts workshops.</p>
            </div>

            <div className="process-step">
              <div className="step-circle">6</div>
              <h3 className="step-title">Review Progress</h3>
              <p className="step-desc">Quarterly ASER-aligned learning diagnostic tests and parent-teacher feedback sessions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: UPCOMING ACTIVITIES */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Community Calendar</span>
            <h2 className="section-title">
              Upcoming <span className="highlight">Activities</span>
            </h2>
            <p className="section-subtitle">
              Join hands with our field teams at upcoming community camps and volunteer bootcamps.
            </p>
          </div>

          <div className="home-activities-grid">
            {sampleCalendarEvents.slice(0, 3).map((evt) => (
              <article key={evt.id} className="home-event-card">
                <div className="home-event-date-pill">
                  <Calendar size={14} />
                  <span>{evt.date} &bull; {evt.time.split('-')[0]}</span>
                </div>
                <span className="badge-pill badge-gold event-cat-badge">{evt.category.toUpperCase()}</span>
                <h3 className="home-event-title">{evt.title}</h3>
                <p className="home-event-desc">{evt.description}</p>
                
                <div className="home-event-meta">
                  <MapPin size={14} color="#e86014" />
                  <span>{evt.location}</span>
                </div>

                <Link to="/activity-calendar" className="home-event-link">
                  RSVP & View Details <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>

          <div className="view-all-events-wrap">
            <Link to="/activity-calendar" className="btn-primary">
              View All Calendar Events <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION F: FEATURED VOLUNTEER */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="featured-volunteer-card">
            <div className="fv-image-col">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
                alt="Featured Volunteer Educator Ananya Deshmukh" 
                className="fv-img"
                loading="lazy"
              />
              <span className="fv-badge">Featured Changemaker</span>
            </div>

            <div className="fv-content-col">
              <span className="badge-pill badge-orange">Volunteer Spotlight</span>
              <h2 className="fv-name">Ananya Deshmukh</h2>
              <p className="fv-role">Undergraduate Student & Weekend Remedial Educator, Mumbai</p>
              
              <blockquote className="fv-quote">
                “Teaching out-of-school girls on Sunday mornings taught me that education is the most powerful equalizer. Watching an 11-year-old solve her first math problem with pride is an irreplaceable joy.”
              </blockquote>

              <div className="fv-stats-row">
                <div className="fv-stat-item">
                  <strong className="fv-num">140+</strong>
                  <span>Volunteer Hours</span>
                </div>
                <div className="fv-stat-item">
                  <strong className="fv-num">24</strong>
                  <span>Girls Mentored</span>
                </div>
                <div className="fv-stat-item">
                  <strong className="fv-num">100%</strong>
                  <span>Pass Rate</span>
                </div>
              </div>

              <div className="fv-actions">
                <Link to="/get-involved" className="btn-primary">
                  Become a Volunteer Like Ananya <ArrowRight size={16} />
                </Link>
                <small className="fv-disclaimer">
                  <Info size={12} /> Clearly identified sample profile for demonstration purposes.
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G: NEWSLETTER WITH VALIDATION & DEMONSTRATION NOTICE */}
      <section className="join-movement-banner">
        <div className="container join-movement-container">
          <div className="join-movement-text">
            <h2>Join the Movement</h2>
            <p>Every small effort counts. Sign up to receive quarterly stories of hope and invitations to community drives.</p>
            <div className="newsletter-demo-tag">
              <Info size={13} />
              <span>Frontend demonstration: Subscribed emails are stored securely in local browser storage; no actual mass marketing emails are dispatched.</span>
            </div>
          </div>

          <form className="join-movement-form" onSubmit={handleBannerSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email address (e.g. name@example.com)" 
              value={bannerEmail}
              onChange={(e) => setBannerEmail(e.target.value)}
              required
              aria-label="Email for joining movement"
            />
            <button type="submit" className="btn-subscribe-banner">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
