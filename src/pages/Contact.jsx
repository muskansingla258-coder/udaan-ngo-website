import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Clock, Send, CheckCircle2, 
  HelpCircle, MessageSquare, AlertCircle, HeartHandshake,
  Building, ChevronDown, ChevronUp, ShieldCheck, Headphones
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail, isValidPhone, appendToStorageList } from '../utils/formHelpers';
import Breadcrumbs from '../components/Breadcrumbs';
import FormField from '../components/common/FormField';
import SelectField from '../components/common/SelectField';
import TextareaField from '../components/common/TextareaField';
import './Contact.css';

/**
 * Regional Offices & Field Hubs Data
 */
const regionalHubs = [
  {
    city: 'Delhi NCR (Headquarters)',
    role: 'Central Administration, Policy & Curriculum Hub',
    address: 'Udaan House, 42 Kasturba Gandhi Marg, Connaught Place, New Delhi 110001',
    phone: '+91 (11) 4567 8900',
    email: 'delhi@udaanfoundation.org',
    timings: 'Mon - Sat: 9:00 AM - 6:30 PM IST',
    metro: 'Barakhamba Road / Janpath Metro Station (5 min walk)'
  },
  {
    city: 'Mumbai Hub',
    role: 'Western Region Operations & CSR Partnerships',
    address: 'Plot 18, Bandra-Kurla Complex (BKC), Bandra East, Mumbai 400051',
    phone: '+91 (22) 2654 3210',
    email: 'mumbai@udaanfoundation.org',
    timings: 'Mon - Fri: 9:30 AM - 6:00 PM IST',
    metro: 'Bandra / Kurla Station Connection'
  },
  {
    city: 'Bengaluru Tech & Learning Hub',
    role: 'Digital Literacy, STEM Curriculum & Innovation Lab',
    address: 'Indiranagar 100ft Road, Stage 2, Bengaluru 560038',
    phone: '+91 (80) 4123 5678',
    email: 'bangalore@udaanfoundation.org',
    timings: 'Mon - Fri: 9:00 AM - 6:00 PM IST',
    metro: 'Indiranagar Metro (Purple Line)'
  }
];

const contactFaqs = [
  {
    id: 'cf-1',
    q: 'Can I visit an Udaan learning center or shelter before volunteering?',
    a: 'Absolutely! We encourage potential volunteers and donors to schedule a guided center walkthrough. Due to our child safeguarding policy, all visits require 48-hour prior registration and identity verification.'
  },
  {
    id: 'cf-2',
    q: 'How soon do I receive my volunteer or mentorship onboarding confirmation?',
    a: 'Onboarding confirmations and volunteer badges are sent to your registered email address within 24 to 48 hours. You can track all your active commitments via your Volunteer Passport.'
  },
  {
    id: 'cf-3',
    q: 'How can college students or NSS clubs organize a campus book/ration drive?',
    a: 'You can submit the form above selecting "Volunteering Opportunities" or reach out directly to volunteer@udaanfoundation.org. Our youth engagement officer will provide campaign banners, collection guidelines, and logistics support.'
  },
  {
    id: 'cf-4',
    q: 'What is your response time for emergency child welfare reporting?',
    a: 'For urgent child welfare cases in Delhi-NCR, Mumbai, and Bengaluru, our helpline (+91 98110 00000) provides 24/7 telephonic intake and coordinates directly with local Child Welfare Committees (CWC) and CHILDLINE 1098.'
  }
];

/**
 * Contact Us Page (Assigned to Person 1)
 * Syllabus Concepts Demonstrated:
 * - Controlled components & two-way state binding
 * - Form validation (Email regex, required fields check)
 * - Promises & async/await submission handling
 * - Browser Storage (localStorage saving inquiries)
 * - Accessibility (labels, aria-invalid, alert banners)
 * - CSS Grid responsive layout
 */
export default function Contact({ showToast }) {
  useDocumentTitle('Contact Us');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'general',
    priority: 'Normal',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (formData.phone.trim() && !isValidPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formValidationErrors = validateForm();
    if (Object.keys(formValidationErrors).length > 0) {
      setErrors(formValidationErrors);
      showToast('Please fix the errors before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate async API call with Promise
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      appendToStorageList('udaan_contact_inquiries', {
        ...formData,
        submittedAt: new Date().toISOString()
      });

      setIsSuccess(true);
      showToast('Your message has been sent successfully!', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: 'general',
        priority: 'Normal',
        subject: '',
        message: ''
      });
    } catch (err) {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      {/* BREADCRUMBS */}
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      {/* HEADER BANNER */}
      <section className="contact-hero-banner">
        <div className="container">
          <span className="badge-pill badge-orange">Get in Touch</span>
          <h1 className="contact-hero-title">We'd Love to Hear From You</h1>
          <p className="contact-hero-subtitle">
            Have questions about our child education programs, CSR partnerships, or volunteering?
            Our team is here to support you across multiple regional hubs.
          </p>
        </div>
      </section>

      {/* MAIN CONTACT CONTENT */}
      <section className="section-padding">
        <div className="container contact-layout-grid">
          {/* Left Column: Contact Information Cards */}
          <aside className="contact-info-column" aria-label="Contact Information">
            <div className="info-card-box">
              <h2 className="info-box-title">Central Operations</h2>
              <p className="info-box-desc">
                Visit our central operations office or schedule a community learning center tour.
              </p>

              <div className="contact-details-list">
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <MapPin size={20} color="#e86014" />
                  </div>
                  <div>
                    <strong>National Office:</strong>
                    <p>Udaan House, 42 Kasturba Gandhi Marg, New Delhi, 110001, India</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Phone size={20} color="#e86014" />
                  </div>
                  <div>
                    <strong>Direct Helplines:</strong>
                    <p>+91 (11) 4567 8900 / +91 98110 00000</p>
                    <small className="muted-text">Mon - Sat: 9:00 AM - 6:30 PM IST</small>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Mail size={20} color="#e86014" />
                  </div>
                  <div>
                    <strong>Email Inquiries:</strong>
                    <p>contact@udaanfoundation.org</p>
                    <p>volunteer@udaanfoundation.org</p>
                  </div>
                </div>
              </div>

              {/* Assurance Callout */}
              <div className="contact-guarantee-badge">
                <div className="guarantee-row">
                  <Clock size={16} color="#e86014" />
                  <span>Avg. response time: <strong>&lt; 24 business hours</strong></span>
                </div>
                <div className="guarantee-row">
                  <ShieldCheck size={16} color="#16a34a" />
                  <span>Student project verified & child safeguarding compliant</span>
                </div>
              </div>
            </div>

            {/* Quick Assistance Box */}
            <div className="assistance-card-box">
              <HeartHandshake size={32} color="#e86014" />
              <h3>Corporate Partnerships & CSR</h3>
              <p>Looking to align your corporate social responsibility mandate with proven grassroots impact?</p>
              <a href="mailto:csr@udaanfoundation.org" className="csr-mail-link">
                csr@udaanfoundation.org
              </a>
            </div>
          </aside>

          {/* Right Column: Interactive Controlled Contact Form */}
          <section className="contact-form-column" aria-label="Send a message">
            <div className="form-card-container">
              <h2 className="form-card-title">Send Us a Message</h2>
              <p className="form-card-desc">
                Fill out the form below and an Udaan representative will respond directly.
              </p>

              {isSuccess && (
                <div className="form-alert-success" role="alert">
                  <CheckCircle2 size={24} color="#16a34a" />
                  <div>
                    <strong>Thank you for contacting Udaan!</strong>
                    <p>Your inquiry has been stored locally. Our representative will get back to you shortly.</p>
                  </div>
                </div>
              )}

              <form className="contact-main-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid-2">
                  <FormField
                    id="name"
                    name="name"
                    label="Your Name"
                    placeholder="e.g. Rahul Sharma"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    touched={Boolean(errors.name)}
                  />

                  <FormField
                    id="email"
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="e.g. rahul@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    touched={Boolean(errors.email)}
                  />
                </div>

                <div className="form-grid-2">
                  <FormField
                    id="phone"
                    name="phone"
                    type="tel"
                    label="Phone Number (Optional)"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    touched={Boolean(errors.phone)}
                  />

                  <SelectField
                    id="category"
                    name="category"
                    label="Inquiry Category"
                    value={formData.category}
                    onChange={handleChange}
                    options={[
                      { value: 'general', label: 'General Inquiry' },
                      { value: 'mentorship', label: 'Child Mentorship & Volunteering' },
                      { value: 'csr', label: 'Corporate CSR Partnership' },
                      { value: 'academic', label: 'College / NSS Campus Drives' },
                      { value: 'media', label: 'Media & Press' }
                    ]}
                  />
                </div>

                <div className="form-grid-2">
                  <FormField
                    id="subject"
                    name="subject"
                    label="Subject"
                    placeholder="How can we help you?"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    touched={Boolean(errors.subject)}
                  />

                  <SelectField
                    id="priority"
                    name="priority"
                    label="Urgency / Priority"
                    value={formData.priority}
                    onChange={handleChange}
                    options={[
                      { value: 'Normal', label: 'Normal (Response within 24h)' },
                      { value: 'Priority', label: 'Priority Inquiry (Response within 12h)' },
                      { value: 'Urgent', label: 'Urgent Child Welfare Case' }
                    ]}
                  />
                </div>

                <TextareaField
                  id="message"
                  name="message"
                  label="Your Message"
                  placeholder="Please tell us details regarding your query..."
                  required
                  rows={5}
                  maxLength={500}
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  touched={Boolean(errors.message)}
                />

                <button 
                  type="submit" 
                  className="btn-primary btn-submit-contact"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Sending Message...'
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </section>
        </div>
      </section>

      {/* REGIONAL OFFICES & FIELD HUBS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Our Presence</span>
            <h2 className="section-title">Regional Offices & Field Hubs</h2>
            <p className="section-subtitle">
              Reach out to our decentralized regional teams supporting local education centers across India.
            </p>
          </div>

          <div className="regional-hubs-grid">
            {regionalHubs.map((hub, index) => (
              <div key={index} className="regional-hub-card">
                <div className="hub-card-header">
                  <div className="hub-city-icon">
                    <Building size={22} />
                  </div>
                  <div>
                    <h3 className="hub-city-name">{hub.city}</h3>
                    <span className="hub-role-badge">{hub.role}</span>
                  </div>
                </div>

                <div className="hub-card-body">
                  <div className="hub-detail-item">
                    <MapPin size={16} className="hub-icon-muted" />
                    <span>{hub.address}</span>
                  </div>
                  <div className="hub-detail-item">
                    <Phone size={16} className="hub-icon-muted" />
                    <strong>{hub.phone}</strong>
                  </div>
                  <div className="hub-detail-item">
                    <Mail size={16} className="hub-icon-muted" />
                    <a href={`mailto:${hub.email}`}>{hub.email}</a>
                  </div>
                  <div className="hub-detail-item">
                    <Clock size={16} className="hub-icon-muted" />
                    <span>{hub.timings}</span>
                  </div>
                </div>

                <div className="hub-card-footer">
                  <span className="hub-metro-tag">
                    <strong>Transit:</strong> {hub.metro}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FAQS ACCORDION */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-soft">Common Inquiries</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Quick answers to the questions we receive most often from community members and donors.
            </p>
          </div>

          <div className="contact-faqs-accordion">
            {contactFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`contact-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="contact-faq-question-btn"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <div className="faq-chevron">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="contact-faq-answer-body">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHILDLINE / EMERGENCY HELPLINE BANNER */}
      <section className="emergency-helpline-banner">
        <div className="container">
          <div className="emergency-inner">
            <div className="emergency-icon-wrap">
              <Headphones size={32} />
            </div>
            <div className="emergency-text">
              <h3>Immediate Child Protection Support</h3>
              <p>
                If you encounter a child in need of immediate emergency assistance, care, or shelter, 
                contact the national 24/7 toll-free helpline directly at <strong>1098 (CHILDLINE India)</strong> 
                or reach our field protection officer at <strong>+91 98110 00000</strong>.
              </p>
            </div>
            <a href="tel:1098" className="btn-emergency-call">
              Call 1098 Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
