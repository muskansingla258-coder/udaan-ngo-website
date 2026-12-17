import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, Search, ChevronDown, ChevronUp, MessageSquare, 
  Mail, Phone, ArrowRight, HeartHandshake, CheckCircle2 
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import { faqCategories, allFaqs } from '../data/faqData';
import { useDebounce } from '../hooks/useDebounce';
import './Help.css';

/**
 * Help & FAQs Page
 * Syllabus Concepts Demonstrated:
 * - Search Debouncing with custom hook (useDebounce)
 * - Accordion pattern with single/multiple expanded state
 * - Filter by category + instant text match
 * - Empty state with quick reset
 * - Semantic and keyboard accessible UI
 */
export default function Help() {
  useDocumentTitle('Help & FAQs');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 300);

  // Expanded FAQ state (array of open question IDs for multiple expansion or single id)
  const [openFaqIds, setOpenFaqIds] = useState(['faq-v-1']);

  const toggleFaq = (id) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter FAQs based on category and debounced search query
  const filteredFaqs = useMemo(() => {
    return allFaqs.filter((faq) => {
      const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
      const q = debouncedSearch.toLowerCase().trim();
      const matchesSearch = 
        !q || 
        faq.question.toLowerCase().includes(q) || 
        faq.answer.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, debouncedSearch]);

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchInput('');
  };

  return (
    <main className="help-page">
      <Breadcrumbs items={[{ label: 'Help & FAQs' }]} />

      {/* 1. HERO SEARCH HEADER */}
      <section className="help-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">
              <HelpCircle size={14} /> Support Center
            </span>
            <h1 className="section-title">How Can We Help You?</h1>
            <p className="section-subtitle">
              Find fast answers to frequently asked questions regarding volunteering, tax receipts (80G), child welfare programs, and governance.
            </p>
          </div>

          {/* Search Box */}
          <div className="help-search-wrapper">
            <Search size={20} className="help-search-icon" />
            <input
              type="text"
              placeholder="Search by keywords (e.g. 80G tax receipt, weekend volunteering, dropouts, mobile clinic)..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="help-search-input"
              aria-label="Search FAQs"
            />
            {searchInput && (
              <button 
                type="button" 
                className="btn-clear-search" 
                onClick={() => setSearchInput('')}
                aria-label="Clear search"
              >
                &times;
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS & FAQS LIST */}
      <section className="section-padding bg-white">
        <div className="container">
          {/* Category Tabs */}
          <div className="faq-category-pills">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`faq-cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="faq-results-counter">
            <span>Showing {filteredFaqs.length} answered questions</span>
          </div>

          {/* FAQ Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="faq-empty-state">
              <HelpCircle size={48} color="#a89f98" />
              <h3>No matching questions found</h3>
              <p>We couldn't find any questions matching "{searchInput}". Try searching with different keywords or browse all categories.</p>
              <button type="button" className="btn-primary" onClick={handleClearFilters}>
                View All FAQs
              </button>
            </div>
          ) : (
            <div className="faq-accordion-container">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqIds.includes(faq.id);

                return (
                  <div key={faq.id} className={`help-faq-card ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="help-faq-question"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-q-text">{faq.question}</span>
                      <div className="faq-q-chevron">
                        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="help-faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. STILL NEED HELP? CONTACT SUPPORT CARDS */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Still Have Questions?</h2>
            <p className="section-subtitle">
              Our support team is available Monday through Saturday to assist you directly.
            </p>
          </div>

          <div className="support-channels-grid">
            <div className="support-channel-card">
              <div className="channel-icon-wrap">
                <MessageSquare size={28} color="#e86014" />
              </div>
              <h3>Send an Enquiry</h3>
              <p>Fill out our detailed contact form with your query or feedback.</p>
              <Link to="/contact" className="channel-link">
                Go to Contact Form <ArrowRight size={14} />
              </Link>
            </div>

            <div className="support-channel-card">
              <div className="channel-icon-wrap">
                <HeartHandshake size={28} color="#e86014" />
              </div>
              <h3>Partnerships & CSR</h3>
              <p>Connect with our Institutional Relations cell for college or corporate collaborations.</p>
              <Link to="/partners" className="channel-link">
                Explore Partnerships <ArrowRight size={14} />
              </Link>
            </div>

            <div className="support-channel-card">
              <div className="channel-icon-wrap">
                <Phone size={28} color="#e86014" />
              </div>
              <h3>Direct Helpline</h3>
              <p>Call our central secretariat: +91 (11) 4567 8900 (Mon-Sat, 9AM-6:30PM IST).</p>
              <a href="tel:+911145678900" className="channel-link">
                Call +91 11 4567 8900 <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
