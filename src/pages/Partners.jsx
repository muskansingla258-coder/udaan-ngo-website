import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, GraduationCap, HeartHandshake, ShieldCheck, 
  BarChart3, Users, Award, CheckCircle2, Send, ArrowRight,
  ExternalLink, Sparkles
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail, isValidPhone, appendToStorageList } from '../utils/formHelpers';
import Breadcrumbs from '../components/Breadcrumbs';
import FormField from '../components/common/FormField';
import SelectField from '../components/common/SelectField';
import TextareaField from '../components/common/TextareaField';
import { partnerCategories, partnershipBenefits, samplePartnerTestimonials } from '../data/partnersData';
import './Partners.css';

/**
 * Partners & Supporters Page
 * Syllabus Concepts Demonstrated:
 * - Multi-page SPA route (/partners)
 * - Controlled components & form validation
 * - Dynamic list rendering with keys
 * - CSS Grid & Responsive layouts
 * - Browser Storage (localStorage)
 */
export default function Partners({ showToast }) {
  useDocumentTitle('Partners & Supporters');

  const [activeCategoryTab, setActiveCategoryTab] = useState('academic');
  const [formData, setFormData] = useState({
    organizationName: '',
    category: 'academic',
    contactPerson: '',
    email: '',
    phone: '',
    proposal: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.organizationName.trim()) newErrors.organizationName = 'Organization / College name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Official email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (formData.phone.trim() && !isValidPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.proposal.trim() || formData.proposal.length < 15) {
      newErrors.proposal = 'Please summarize your collaboration idea (min 15 characters)';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (showToast) showToast('Please fix the errors before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      appendToStorageList('udaan_partner_inquiries', {
        ...formData,
        submittedAt: new Date().toISOString()
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      if (showToast) showToast('Partnership proposal received! Our team will contact you.', 'success');
      setFormData({
        organizationName: '',
        category: 'academic',
        contactPerson: '',
        email: '',
        phone: '',
        proposal: ''
      });
    }, 1000);
  };

  const selectedCategoryData = partnerCategories.find((cat) => cat.id === activeCategoryTab) || partnerCategories[0];

  return (
    <main className="partners-page">
      <Breadcrumbs items={[{ label: 'Partners & Supporters' }]} />

      {/* 1. HERO SECTION */}
      <section className="partners-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Collaborate For Scale</span>
            <h1 className="section-title">Together, We Fuel Every Child's Flight</h1>
            <p className="section-subtitle">
              Transforming childhood outcomes requires strong multi-sectoral alliances. We partner with universities, corporate CSR foundations, and healthcare groups to build sustainable grassroots ecosystems.
            </p>
          </div>

          <div className="partners-stats-banner">
            <div className="p-stat">
              <span className="p-num">45+</span>
              <span className="p-lbl">College & University Chapters</span>
            </div>
            <div className="p-stat">
              <span className="p-num">28</span>
              <span className="p-lbl">Corporate CSR Alliances</span>
            </div>
            <div className="p-stat">
              <span className="p-num">100%</span>
              <span className="p-lbl">Audited Program Transparency</span>
            </div>
            <div className="p-stat">
              <span className="p-num">80G</span>
              <span className="p-lbl">Indian Tax Exemption Eligible</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNERSHIP CATEGORIES & FORMS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Collaboration Pathways</h2>
            <p className="section-subtitle">
              Choose the model that aligns with your institutional expertise and mandate.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="category-tabs-row">
            {partnerCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cat-tab-btn ${activeCategoryTab === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategoryTab(cat.id)}
              >
                {cat.id === 'academic' && <GraduationCap size={18} />}
                {cat.id === 'corporate' && <Building2 size={18} />}
                {cat.id === 'community' && <HeartHandshake size={18} />}
                <span>{cat.title}</span>
              </button>
            ))}
          </div>

          {/* Active Category Display Card */}
          <div className="category-detail-card">
            <div className="detail-header-row">
              <div>
                <span className="badge-pill badge-gold">{selectedCategoryData.badge}</span>
                <h3 className="detail-title">{selectedCategoryData.title}</h3>
              </div>
            </div>
            <p className="detail-desc">{selectedCategoryData.description}</p>

            <div className="collaboration-forms-grid">
              <div className="forms-col">
                <h4>Typical Forms of Collaboration:</h4>
                <ul className="forms-list">
                  {selectedCategoryData.forms.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} color="#e86014" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sample-partners-col">
                <h4>Demonstration Partner Showcases:</h4>
                <div className="sample-partners-list">
                  {selectedCategoryData.samplePartners.map((partner, idx) => (
                    <div key={idx} className="sample-partner-item">
                      <div className="partner-item-icon">
                        <Sparkles size={16} color="#f5a623" />
                      </div>
                      <div>
                        <strong>{partner.name}</strong>
                        <p>{partner.projects} &bull; <small className="partner-type">{partner.type}</small></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PARTNERSHIP BENEFITS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Why Partner With Udaan?</h2>
            <p className="section-subtitle">
              We offer institutional partners complete programmatic clarity, compliance rigor, and verifiable field metrics.
            </p>
          </div>

          <div className="benefits-cards-grid">
            {partnershipBenefits.map((b, idx) => (
              <div key={idx} className="benefit-card">
                <div className="benefit-icon-box">
                  {b.icon === 'ShieldCheck' && <ShieldCheck size={26} color="#e86014" />}
                  {b.icon === 'BarChart3' && <BarChart3 size={26} color="#e86014" />}
                  {b.icon === 'Users' && <Users size={26} color="#e86014" />}
                  {b.icon === 'Award' && <Award size={26} color="#e86014" />}
                </div>
                <h3 className="benefit-card-title">{b.title}</h3>
                <p className="benefit-card-desc">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNER TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Voices of Collaboration</h2>
          </div>

          <div className="partner-quotes-grid">
            {samplePartnerTestimonials.map((t) => (
              <div key={t.id} className="partner-quote-card">
                <span className="quote-tag">{t.tag}</span>
                <p className="quote-body">“{t.quote}”</p>
                <div className="quote-footer">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PARTNERSHIP ENQUIRY FORM */}
      <section className="section-padding bg-warm" id="partner-form">
        <div className="container">
          <div className="partner-form-wrapper">
            <div className="form-intro-col">
              <span className="badge-pill badge-orange">Initiate Dialogue</span>
              <h2>Submit a Partnership Proposal</h2>
              <p>
                Whether you represent a college NSS society, corporate CSR division, or healthcare foundation, our partnerships team will reach out within 2 business days.
              </p>
              
              <div className="quick-reassurance-box">
                <ShieldCheck size={20} color="#16a34a" />
                <p>All institutional inquiries are treated with confidentiality. Tax deductible receipts and MOU drafts provided upon approval.</p>
              </div>

              <div className="links-subgroup">
                <p>Looking for individual volunteering or reports?</p>
                <div className="sublinks-row">
                  <Link to="/get-involved" className="sublink-item">
                    Volunteer Openings <ArrowRight size={14} />
                  </Link>
                  <Link to="/impact" className="sublink-item">
                    Impact Metrics <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="form-input-col">
              {isSuccess ? (
                <div className="form-success-card">
                  <CheckCircle2 size={48} color="#16a34a" />
                  <h3>Partnership Proposal Submitted!</h3>
                  <p>
                    Thank you for initiating collaboration. Our Strategic Partnerships Cell has received your information and will review the proposal.
                  </p>
                  <button 
                    type="button" 
                    className="btn-outline"
                    onClick={() => setIsSuccess(false)}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form className="partner-main-form" onSubmit={handleSubmit} noValidate>
                  <FormField
                    id="p-orgName"
                    name="organizationName"
                    label="Organization / Institution Name"
                    placeholder="e.g. Modern College of Arts & Science or Apex Tech Ltd."
                    required
                    value={formData.organizationName}
                    onChange={handleInputChange}
                    error={errors.organizationName}
                    touched={Boolean(errors.organizationName)}
                  />

                  <div className="form-row-2">
                    <SelectField
                      id="p-category"
                      name="category"
                      label="Partnership Category"
                      value={formData.category}
                      onChange={handleInputChange}
                      options={[
                        { value: 'academic', label: 'College / University / NSS' },
                        { value: 'corporate', label: 'Corporate CSR / Sponsorship' },
                        { value: 'healthcare', label: 'Healthcare / Medical Camp' },
                        { value: 'ngo', label: 'Local NGO / Community Group' }
                      ]}
                    />

                    <FormField
                      id="p-contactPerson"
                      name="contactPerson"
                      label="Contact Person"
                      placeholder="e.g. Dr. Rajesh Khanna"
                      required
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      error={errors.contactPerson}
                      touched={Boolean(errors.contactPerson)}
                    />
                  </div>

                  <div className="form-row-2">
                    <FormField
                      id="p-email"
                      name="email"
                      type="email"
                      label="Official Email Address"
                      placeholder="rajesh@college.edu or csr@company.com"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                      touched={Boolean(errors.email)}
                    />

                    <FormField
                      id="p-phone"
                      name="phone"
                      type="tel"
                      label="Phone Number (Optional)"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      error={errors.phone}
                      touched={Boolean(errors.phone)}
                    />
                  </div>

                  <TextareaField
                    id="p-proposal"
                    name="proposal"
                    label="Collaboration Scope & Idea"
                    placeholder="Outline how your institution wishes to collaborate (e.g. 50 student volunteers for weekend math classes, book drive on campus, CSR grant for mobile clinic)..."
                    required
                    rows={4}
                    maxLength={500}
                    value={formData.proposal}
                    onChange={handleInputChange}
                    error={errors.proposal}
                    touched={Boolean(errors.proposal)}
                  />

                  <button 
                    type="submit" 
                    className="btn-primary btn-submit-partner"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending Proposal...' : (
                      <>
                        <Send size={16} /> Submit Partnership Proposal
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
