import React, { useState } from 'react';
import { 
  Heart, ShieldCheck, ChevronDown, ChevronUp, ArrowRight, 
  Sparkles, CheckCircle2, Award, Clock, Users, AlertTriangle, FileText 
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import { donationCampaigns, contributionTiers, donationFAQs } from '../data/donationCentreData';
import './DonationCentre.css';

/**
 * Donation Centre Page
 * Syllabus Concepts Demonstrated:
 * - Multi-page SPA Navigation (/donation-centre)
 * - Lifting state up (invoking onOpenDonate from App shell)
 * - Dynamic data mapping and progress percentage calculations
 * - Interactive Accordion with useState
 * - Accessible notice callouts
 */
export default function DonationCentre({ onOpenDonate, showToast }) {
  useDocumentTitle('Donation Centre & Campaigns');

  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const handleSupportCampaign = (campaign) => {
    if (onOpenDonate) {
      onOpenDonate();
    }
  };

  const handleSelectTier = (tier) => {
    if (onOpenDonate) {
      onOpenDonate();
    }
  };

  return (
    <main className="donation-centre-page">
      <Breadcrumbs items={[{ label: 'Donation Centre' }]} />

      {/* 1. HERO BANNER */}
      <section className="don-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">
              <Heart size={14} fill="#e86014" /> High-Impact Giving
            </span>
            <h1 className="section-title">Invest in a Child's Future</h1>
            <p className="section-subtitle">
              Every contribution provides nutritious meals, remedial tutoring, and life-changing school supplies.
              Transparent, measurable, and 100% tax-deductible under Section 80G.
            </p>
          </div>

          {/* Academic Demonstration Warning Box */}
          <div className="demo-disclaimer-card">
            <AlertTriangle size={24} color="#e86014" />
            <div className="disclaimer-text">
              <strong>Academic Demonstration Notice:</strong>
              <p>
                This Donation Centre is developed for the Front End Engineering-II evaluation. All campaign figures, funds raised, and progress meters are illustrative sample data. The donation button opens an interactive simulated modal — <em>no real financial transactions or bank charges are made</em>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACTIVE CAMPAIGNS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Active Priority Campaigns</h2>
            <p className="section-subtitle">
              Choose an initiative close to your heart to accelerate direct ground intervention.
            </p>
          </div>

          <div className="campaigns-grid">
            {donationCampaigns.map((camp) => {
              const pct = Math.min(100, Math.round((camp.raisedAmount / camp.targetAmount) * 100));

              return (
                <article key={camp.id} className="campaign-card">
                  <div className="campaign-img-wrap">
                    <img src={camp.image} alt={camp.title} className="campaign-img" loading="lazy" />
                    <span className="campaign-badge">{camp.badge}</span>
                    <span className="campaign-tag-pill">{camp.tag}</span>
                  </div>

                  <div className="campaign-card-body">
                    <h3 className="campaign-title">{camp.title}</h3>
                    <p className="campaign-summary">{camp.summary}</p>

                    <div className="campaign-tangible-box">
                      <Sparkles size={16} color="#e86014" />
                      <span>{camp.tangibleImpact}</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="campaign-progress-block">
                      <div className="progress-labels-row">
                        <span className="raised-amount">
                          ₹{camp.raisedAmount.toLocaleString()} <small>raised</small>
                        </span>
                        <span className="pct-label">{pct}%</span>
                      </div>
                      <div className="camp-progress-track">
                        <div className="camp-progress-fill" style={{ width: `${pct}%` }}></div>
                      </div>
                      <div className="progress-meta-row">
                        <span>Goal: ₹{camp.targetAmount.toLocaleString()}</span>
                        <span><Clock size={12} /> {camp.daysLeft} days left</span>
                      </div>
                    </div>

                    <button 
                      type="button" 
                      className="btn-primary btn-support-campaign"
                      onClick={() => handleSupportCampaign(camp)}
                    >
                      <Heart size={16} fill="currentColor" /> Support This Campaign
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TANGIBLE CONTRIBUTION TIERS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Tangible Contribution Options</h2>
            <p className="section-subtitle">
              See precisely what your generous sponsorship can provide for children on the ground.
            </p>
          </div>

          <div className="contribution-tiers-grid">
            {contributionTiers.map((tier, idx) => (
              <div key={idx} className="tier-card">
                <div className="tier-card-header">
                  <span className="tier-amount-pill">₹{tier.amount.toLocaleString()}</span>
                  <h3 className="tier-title">{tier.title}</h3>
                </div>
                <p className="tier-impact">{tier.impact}</p>
                <button 
                  type="button" 
                  className="btn-outline btn-tier-action"
                  onClick={() => handleSelectTier(tier)}
                >
                  Give ₹{tier.amount.toLocaleString()} Now <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DONOR TRUST & TAX BENEFITS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="trust-tax-banner">
            <div className="tt-content-col">
              <span className="badge-pill badge-gold">Tax Benefits</span>
              <h2>Tax Savings with Section 80G</h2>
              <p>
                Indian tax residents can claim a 50% deduction on taxable income for all contributions made to Udaan.
                Upon completing a donation, an official digital 80G receipt is dispatched directly to your inbox.
              </p>

              <div className="tt-points-list">
                <div className="tt-point">
                  <CheckCircle2 size={18} color="#16a34a" />
                  <span>Immediate digital receipts with registration number</span>
                </div>
                <div className="tt-point">
                  <CheckCircle2 size={18} color="#16a34a" />
                  <span>Quarterly field photo & progress updates</span>
                </div>
                <div className="tt-point">
                  <CheckCircle2 size={18} color="#16a34a" />
                  <span>Annual independent third-party audited disclosures</span>
                </div>
              </div>
            </div>

            <div className="tt-side-card">
              <ShieldCheck size={48} color="#e86014" />
              <h3>100% Transparency</h3>
              <p>84% of funds go straight to child welfare programs, with verified field logs.</p>
              <button 
                type="button" 
                className="btn-primary"
                onClick={onOpenDonate}
              >
                Donate to Any Need
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DONATION FAQS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Donation FAQs</h2>
          </div>

          <div className="donation-faqs-wrap">
            {donationFAQs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`faq-card-item ${isOpen ? 'active' : ''}`}>
                  <button 
                    type="button" 
                    className="faq-toggle-header"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <div className="faq-toggle-icon">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="faq-body-content">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
