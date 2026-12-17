import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Download, ChevronDown, ChevronUp, Briefcase, 
  ArrowRight, CheckCircle2, Building, HandHeart, 
  FileCheck, Sparkles, GraduationCap, BookOpen, Users, 
  Clock, Laptop, MapPin, Award, Layers, UserCheck
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail, appendToStorageList } from '../utils/formHelpers';
import Breadcrumbs from '../components/Breadcrumbs';
import FormField from '../components/common/FormField';
import SelectField from '../components/common/SelectField';
import TextareaField from '../components/common/TextareaField';
import { jobOpenings, volunteerFAQs } from '../data/jobsData';
import JobDetailModal from '../components/JobDetailModal';
import './GetInvolved.css';

/**
 * Get Involved Page (Assigned to Person 3)
 * Syllabus Concepts Demonstrated:
 * - Controlled components & input validation
 * - useState for Volunteer form & FAQ accordion
 * - Modal composition with JobDetailModal
 * - Browser Storage (localStorage saving volunteer submissions)
 * - Event handling & CSS Grid/Flexbox layouts
 */
export default function GetInvolved({ onOpenDonate, showToast }) {
  useDocumentTitle('Get Involved');

  // Volunteer form state
  const [volunteerForm, setVolunteerForm] = useState({
    fullName: '',
    email: '',
    areaOfInterest: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmittingVolunteer, setIsSubmittingVolunteer] = useState(false);
  const [isVolunteerSuccess, setIsVolunteerSuccess] = useState(false);

  // FAQ Accordion state (stores open FAQ id)
  const [openFaqId, setOpenFaqId] = useState(volunteerFAQs[0]?.id || null);

  // Job Modal state
  const [selectedJob, setSelectedJob] = useState(null);

  const validate = () => {
    const errs = {};
    if (!volunteerForm.fullName.trim()) errs.fullName = 'Full name is required';
    if (!volunteerForm.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!isValidEmail(volunteerForm.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!volunteerForm.areaOfInterest) {
      errs.areaOfInterest = 'Please select your area of interest';
    }
    return errs;
  };

  const handleVolunteerChange = (e) => {
    const { name, value } = e.target;
    setVolunteerForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate();
    setErrors(errs);
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setTouched({ fullName: true, email: true, areaOfInterest: true });

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      if (showToast) showToast('Please fill out all required fields properly.', 'error');
      return;
    }

    setIsSubmittingVolunteer(true);

    setTimeout(() => {
      appendToStorageList('udaan_volunteers', {
        ...volunteerForm,
        registeredAt: new Date().toISOString()
      });

      setIsSubmittingVolunteer(false);
      setIsVolunteerSuccess(true);
      if (showToast) showToast('Thank you for volunteering with Udaan!', 'success');
      setVolunteerForm({ fullName: '', email: '', areaOfInterest: '', message: '' });
      setTouched({});
    }, 1000);
  };

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleDownloadToolkit = () => {
    showToast('Downloading Udaan Fundraising Toolkit (PDF)...', 'info');
    setTimeout(() => {
      showToast('Fundraising Toolkit downloaded successfully!', 'success');
    }, 1200);
  };

  return (
    <main className="get-involved-page">
      <Breadcrumbs items={[{ label: 'Get Involved' }]} />

      {/* 1. HERO SECTION */}
      <section className="gi-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <h1 className="section-title">Take Action Today.</h1>
            <p className="section-subtitle">
              Whether you want to contribute your time, skills, or resources, there's a place for you in our mission. Join us in creating lasting change through modern, impactful solutions.
            </p>
          </div>

          {/* 2. TOP GRID: VOLUNTEER FORM (LEFT) & FUND/TOOLKIT CARDS (RIGHT) */}
          <div className="gi-top-grid">
            {/* Left Card: Volunteer Interest Form */}
            <div className="volunteer-form-card">
              <div className="card-top-tag">
                <span className="badge-pill badge-orange">
                  <HandHeart size={14} /> Volunteer
                </span>
              </div>
              <h2 className="volunteer-card-title">Volunteer Interest Form</h2>
              <p className="volunteer-card-sub">
                Sign up to offer your time and expertise. We'll match you with the right opportunity.
              </p>

              {isVolunteerSuccess ? (
                <div className="volunteer-success-msg">
                  <CheckCircle2 size={36} color="#16a34a" />
                  <h4>Thank You for Stepping Forward!</h4>
                  <p>Our volunteer coordination team will review your preferences and contact you within 2 business days.</p>
                  <button 
                    type="button" 
                    className="btn-outline btn-reset-form"
                    onClick={() => setIsVolunteerSuccess(false)}
                  >
                    Submit Another Interest
                  </button>
                </div>
              ) : (
                <form className="volunteer-form" onSubmit={handleVolunteerSubmit} noValidate>
                  <div className="form-row-2">
                    <FormField
                      id="vol-fullName"
                      name="fullName"
                      label="Full Name"
                      placeholder="Jane Doe"
                      required
                      value={volunteerForm.fullName}
                      onChange={handleVolunteerChange}
                      onBlur={() => handleBlur('fullName')}
                      error={errors.fullName}
                      touched={touched.fullName}
                    />

                    <FormField
                      id="vol-email"
                      name="email"
                      type="email"
                      label="Email Address"
                      placeholder="jane@example.com"
                      required
                      value={volunteerForm.email}
                      onChange={handleVolunteerChange}
                      onBlur={() => handleBlur('email')}
                      error={errors.email}
                      touched={touched.email}
                    />
                  </div>

                  <SelectField
                    id="vol-areaOfInterest"
                    name="areaOfInterest"
                    label="Area of Interest"
                    required
                    value={volunteerForm.areaOfInterest}
                    onChange={handleVolunteerChange}
                    onBlur={() => handleBlur('areaOfInterest')}
                    error={errors.areaOfInterest}
                    touched={touched.areaOfInterest}
                    placeholder="Select an area..."
                    options={[
                      { value: 'teaching', label: 'Education & Remedial Teaching' },
                      { value: 'healthcare', label: 'Mobile Health Camp Assistance' },
                      { value: 'digital', label: 'Coding & Digital Literacy Mentorship' },
                      { value: 'events', label: 'Community Outreach & Campus Drives' },
                      { value: 'content', label: 'Creative Content & Photography' }
                    ]}
                  />

                  <TextareaField
                    id="vol-message"
                    name="message"
                    label="Brief Message (Optional)"
                    placeholder="Tell us a bit about why you want to join and your availability..."
                    rows={3}
                    maxLength={300}
                    value={volunteerForm.message}
                    onChange={handleVolunteerChange}
                  />

                  <button 
                    type="submit" 
                    className="btn-primary btn-submit-volunteer"
                    disabled={isSubmittingVolunteer}
                  >
                    {isSubmittingVolunteer ? 'Submitting Application...' : 'Submit Volunteer Application'}
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Volunteer Passport & Volunteer Guide */}
            <div className="gi-right-col">
              {/* Card A: Volunteer Impact Highlights */}
              <div className="mission-fund-card">
                <div className="card-top-tag">
                  <span className="badge-pill badge-gold">
                    <CheckCircle2 size={14} /> Volunteer Impact
                  </span>
                </div>
                <h3 className="gi-side-card-title">Join 4,200+ Volunteers</h3>
                <p className="gi-side-card-desc">
                  Every volunteer hour directly powers remedial tutoring, nutritional meal prep, and pediatric wellness checkups across our learning centers.
                </p>

                <div className="monthly-goal-wrap">
                  <div className="monthly-goal-header">
                    <span>Verified Mentorship</span>
                    <span className="goal-pct">100% Impact</span>
                  </div>
                  <div className="goal-progress-bar">
                    <div 
                      className="goal-progress-fill" 
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                </div>

                <a 
                  href="#volunteer-form" 
                  className="btn-gold btn-full-width"
                  style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                >
                  Start Your Journey
                </a>
              </div>

              {/* Card B: Volunteer Onboarding Guide */}
              <div className="toolkit-card">
                <div className="card-top-tag">
                  <span className="badge-pill badge-soft">
                    <FileCheck size={14} /> Volunteer Guide
                  </span>
                </div>
                <h3 className="gi-side-card-title">Volunteer Orientation Guide</h3>
                <p className="gi-side-card-desc">
                  Download our child safeguarding policies, lesson plans, and clinic volunteer protocols.
                </p>

                <button 
                  type="button" 
                  className="btn-outline btn-full-width btn-toolkit"
                  onClick={handleDownloadToolkit}
                >
                  <Download size={16} /> Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORPORATE PARTNERSHIPS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="corporate-banner">
            <div className="corporate-text-col">
              <h2 className="corporate-title">Corporate Partnerships</h2>
              <p className="corporate-desc">
                Align your brand with impact. We partner with organizations to create CSR initiatives that make a real difference in children's lives.
              </p>
            </div>
            <div className="corporate-action-col">
              <button 
                type="button" 
                className="btn-dark btn-partner"
                onClick={() => showToast('CSR Partnership inquiry opened. Please email csr@udaanfoundation.org', 'info')}
              >
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. COLLEGE PARTNERSHIPS & STUDENT CHAPTERS */}
      <section className="section-padding bg-peach-light">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Youth In Action</span>
            <h2 className="section-title">College Chapters & NSS Partnerships</h2>
            <p className="section-subtitle">
              We collaborate with undergraduate colleges, university NSS wings, and student social cells to mobilize youth educators across India.
            </p>
          </div>

          <div className="college-partnerships-grid">
            <div className="college-p-card">
              <GraduationCap size={32} color="#e86014" />
              <h3>NSS & Social Cells</h3>
              <p>Form an accredited Udaan chapter on your campus. Students receive verified volunteer hours and field leadership experience.</p>
              <ul className="college-perks-list">
                <li><CheckCircle2 size={14} color="#16a34a" /> Semester teaching fellowships</li>
                <li><CheckCircle2 size={14} color="#16a34a" /> Official university credits & letters</li>
              </ul>
            </div>

            <div className="college-p-card">
              <Award size={32} color="#f5a623" />
              <h3>Campus Ambassadors</h3>
              <p>Represent Udaan at your university. Lead annual book donation drives, organize youth conferences, and rally peers for social equity.</p>
              <ul className="college-perks-list">
                <li><CheckCircle2 size={14} color="#16a34a" /> Executive leadership mentoring</li>
                <li><CheckCircle2 size={14} color="#16a34a" /> Exclusive symposium passes</li>
              </ul>
            </div>

            <div className="college-p-card">
              <Laptop size={32} color="#e86014" />
              <h3>Tech & Research Projects</h3>
              <p>Computer science and social work students can build digital literacy games, open-source learning apps, or conduct field surveys.</p>
              <ul className="college-perks-list">
                <li><CheckCircle2 size={14} color="#16a34a" /> Real-world open source portfolio</li>
                <li><CheckCircle2 size={14} color="#16a34a" /> Guidance from senior developers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3C. BOOK DONATION DRIVES */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="book-drive-banner">
            <div className="book-drive-text">
              <span className="badge-pill badge-gold">Literacy Campaign</span>
              <h2>Share the Gift of Reading: Community Book Drives</h2>
              <p>
                Have gently-used children's storybooks, textbooks, or illustrated encyclopedias at home?
                Donate them to our village reading centers and help build libraries for first-generation learners.
              </p>

              <div className="book-wishlist-box">
                <h4>What We Collect:</h4>
                <div className="wishlist-tags-row">
                  <span className="w-tag">Children's Storybooks (Hindi/English)</span>
                  <span className="w-tag">Elementary Math & Science Textbooks</span>
                  <span className="w-tag">Panchatantra & Folk Tales</span>
                  <span className="w-tag">Unused Drawing Books & Crayons</span>
                  <span className="w-tag">School Backpacks</span>
                </div>
              </div>

              <div className="drop-centers-row">
                <MapPin size={18} color="#e86014" />
                <span>Drop-off centers operating in New Delhi, Gurugram, Mumbai, and Jaipur.</span>
              </div>
            </div>

            <div className="book-drive-action-box">
              <BookOpen size={48} color="#e86014" />
              <h3>Start a Campus Drive</h3>
              <p>Download our step-by-step kit to organize a weekend book collection drive at your society or campus.</p>
              <button 
                type="button" 
                className="btn-primary"
                onClick={handleDownloadToolkit}
              >
                <Download size={16} /> Download Book Drive Kit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3D. ACTIVE FUNDRAISING CAMPAIGNS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Grassroots Appeals</span>
            <h2 className="section-title">Active Community Campaigns</h2>
            <p className="section-subtitle">
              Sponsor targeted resource packages for children preparing for school admissions.
            </p>
          </div>

          <div className="gi-campaigns-grid">
            <div className="gi-campaign-card">
              <span className="gi-camp-tag">Education</span>
              <h3>Pack a Bag for School Campaign</h3>
              <p>Providing 500 out-of-school children with comprehensive kits including durable backpacks, notebooks, uniform pairs, and geometry tools.</p>
              
              <div className="gi-camp-progress">
                <div className="gi-progress-header">
                  <span>₹2,45,000 raised</span>
                  <span className="gi-pct">70%</span>
                </div>
                <div className="gi-bar-track">
                  <div className="gi-bar-fill" style={{ width: '70%' }}></div>
                </div>
                <span className="gi-goal-sub">Goal: ₹3,50,000 &bull; 18 days left</span>
              </div>

              <button 
                type="button" 
                className="btn-primary btn-full-width"
                onClick={() => {
                  if (showToast) showToast('Thank you! We registered your interest for Pack a Bag for School.', 'success');
                }}
              >
                Support Campaign
              </button>
            </div>

            <div className="gi-campaign-card">
              <span className="gi-camp-tag">Nutrition</span>
              <h3>Winter Nutrition & Warmth Drive</h3>
              <p>Delivering daily hot fortified porridge and thermal sweaters to 800 preschool children in informal slum settlements through winter.</p>
              
              <div className="gi-camp-progress">
                <div className="gi-progress-header">
                  <span>₹1,88,000 resources deployed</span>
                  <span className="gi-pct">75%</span>
                </div>
                <div className="gi-bar-track">
                  <div className="gi-bar-fill" style={{ width: '75%' }}></div>
                </div>
                <span className="gi-goal-sub">Target: 800 children &bull; 24 days active</span>
              </div>

              <button 
                type="button" 
                className="btn-primary btn-full-width"
                onClick={() => {
                  if (showToast) showToast('Thank you! We registered your interest for Winter Nutrition Drive.', 'success');
                }}
              >
                Support Meal Drive
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3E. VOLUNTEER ROLE COMPARISON MATRIX */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-gold">Choose Your Fit</span>
            <h2 className="section-title">Volunteer Role Comparison</h2>
            <p className="section-subtitle">
              Compare time commitments, engagement modes, and skill requirements to find your ideal volunteering opportunity.
            </p>
          </div>

          <div className="role-matrix-table-wrap">
            <table className="role-matrix-table" aria-label="Volunteer role comparison table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Commitment</th>
                  <th>Mode</th>
                  <th>Core Skills</th>
                  <th>Direct Impact</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Weekend Remedial Educator</strong></td>
                  <td>2–4 hrs / week (Sundays)</td>
                  <td><span className="badge-pill badge-orange">In-Person</span></td>
                  <td>Empathy, basic Hindi & Math</td>
                  <td>Teaches 15 children foundational literacy</td>
                  <td>
                    <a href="#vol-fullName" className="btn-table-action">Apply Now</a>
                  </td>
                </tr>
                <tr>
                  <td><strong>Digital Skills & Coding Mentor</strong></td>
                  <td>2 hrs / week (Flexible)</td>
                  <td><span className="badge-pill badge-soft">Hybrid / Remote</span></td>
                  <td>Basic Scratch, Python or Web</td>
                  <td>Equips adolescent girls with tech skills</td>
                  <td>
                    <a href="#vol-fullName" className="btn-table-action">Apply Now</a>
                  </td>
                </tr>
                <tr>
                  <td><strong>Healthcare Camp Coordinator</strong></td>
                  <td>1 full Saturday / month</td>
                  <td><span className="badge-pill badge-orange">In-Person</span></td>
                  <td>Event logistics, first aid</td>
                  <td>Facilitates doctor consultations for 150 kids</td>
                  <td>
                    <a href="#vol-fullName" className="btn-table-action">Apply Now</a>
                  </td>
                </tr>
                <tr>
                  <td><strong>Creative Arts & Storytelling Lead</strong></td>
                  <td>3 hrs / alternate weeks</td>
                  <td><span className="badge-pill badge-orange">In-Person</span></td>
                  <td>Drama, painting, music</td>
                  <td>Expressional therapy for trauma recovery</td>
                  <td>
                    <a href="#vol-fullName" className="btn-table-action">Apply Now</a>
                  </td>
                </tr>
                <tr>
                  <td><strong>Content & Translation Volunteer</strong></td>
                  <td>Project-based (Remote)</td>
                  <td><span className="badge-pill badge-gold">100% Online</span></td>
                  <td>Hindi/English writing, design</td>
                  <td>Translates learning worksheets and guides</td>
                  <td>
                    <a href="#vol-fullName" className="btn-table-action">Apply Now</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. FAQ FOR VOLUNTEERS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">FAQ for Volunteers</h2>
          </div>

          <div className="volunteer-faq-list">
            {volunteerFAQs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`faq-item-card ${isOpen ? 'open' : ''}`}>
                  <button 
                    type="button" 
                    className="faq-question-btn"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <div className="faq-chevron">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="faq-answer-body">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. JOIN THE TEAM (CAREERS) */}
      <section className="section-padding bg-white" id="careers">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Join the Team</h2>
            <p className="section-subtitle">
              Looking for a full-time role? Explore our open positions and build a career with purpose.
            </p>
          </div>

          <div className="jobs-cards-grid">
            {jobOpenings.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-card-header">
                  <h3 className="job-title">{job.title}</h3>
                  <span className={`badge-pill ${job.type === 'Internship' ? 'badge-gold' : 'badge-orange'}`}>
                    {job.type}
                  </span>
                </div>
                <p className="job-summary">{job.summary}</p>
                
                <button 
                  type="button" 
                  className="btn-job-details"
                  onClick={() => setSelectedJob(job)}
                  aria-label={`View details for ${job.title}`}
                >
                  View Details <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Application / Details Modal */}
      <JobDetailModal
        job={selectedJob}
        isOpen={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        onApplySuccess={(msg) => showToast(msg, 'success')}
      />
    </main>
  );
}
