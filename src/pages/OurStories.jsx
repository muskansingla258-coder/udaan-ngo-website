import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, ChevronDown, Play, Quote, Heart, 
  Sparkles, Filter, Users, Search, Image as ImageIcon,
  ShieldCheck, ArrowRight, Info, Eye
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Breadcrumbs from '../components/Breadcrumbs';
import { featuredStories, videoStories, changemakers, communityQuotes, galleryPhotos } from '../data/storiesData';
import StoryDetailModal from '../components/StoryDetailModal';
import VideoModal from '../components/VideoModal';
import Pagination from '../components/common/Pagination';
import './OurStories.css';

/**
 * Our Stories Page (Assigned to Person 2)
 * Syllabus Concepts Demonstrated:
 * - React Hooks: useState, useMemo
 * - useMemo for performant multi-attribute filtering (category & search)
 * - Modal state management with circular previous/next navigation
 * - Photo Gallery with accessible captions
 * - Child dignity and privacy protection safeguards
 */
export default function OurStories() {
  useDocumentTitle('Our Stories & Voices of Impact');

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  
  // Modal states
  const [activeStory, setActiveStory] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState(null);

  // Pagination & view modes (Syllabus: Pagination vs Infinite Scroll / List + useLocalStorage)
  const [currentPage, setCurrentPage] = useState(1);
  const [isPaginatedView, setIsPaginatedView] = useLocalStorage('udaan_stories_paginated', true);
  const pageSize = 3;

  // useMemo hook to filter stories by category and search keyword
  const filteredStories = useMemo(() => {
    return featuredStories.filter((story) => {
      const matchesCategory = selectedCategory === 'all' || story.category === selectedCategory;
      const q = searchKeyword.toLowerCase().trim();
      const matchesSearch = 
        !q ||
        story.title.toLowerCase().includes(q) ||
        story.location.toLowerCase().includes(q) ||
        story.summary.toLowerCase().includes(q) ||
        story.tag.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchKeyword]);

  // Reset to page 1 on filter or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchKeyword]);

  const totalPages = Math.ceil(filteredStories.length / pageSize) || 1;

  const displayedStories = useMemo(() => {
    if (!isPaginatedView) return filteredStories;
    const start = (currentPage - 1) * pageSize;
    return filteredStories.slice(start, start + pageSize);
  }, [filteredStories, isPaginatedView, currentPage]);

  // Previous and Next story navigation handlers for the detail modal
  const currentStoryIndex = useMemo(() => {
    return featuredStories.findIndex((s) => s.id === activeStory?.id);
  }, [activeStory]);

  const handlePrevStory = () => {
    if (currentStoryIndex > 0) {
      setActiveStory(featuredStories[currentStoryIndex - 1]);
    } else {
      setActiveStory(featuredStories[featuredStories.length - 1]);
    }
  };

  const handleNextStory = () => {
    if (currentStoryIndex < featuredStories.length - 1) {
      setActiveStory(featuredStories[currentStoryIndex + 1]);
    } else {
      setActiveStory(featuredStories[0]);
    }
  };

  const spotlightStory = featuredStories[0];

  return (
    <main className="our-stories-page">
      <Breadcrumbs items={[{ label: 'Our Stories' }]} />

      {/* 1. HERO SECTION */}
      <section className="stories-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">Grassroots Transformations</span>
            <h1 className="section-title">Voices of Resilience & Hope</h1>
            <p className="section-subtitle">
              Behind every metric is a child taking their very first flight. Read personal stories of courage from our community centers, rural clinics, and learning labs across India.
            </p>
          </div>

          {/* Child Safeguarding & Privacy Pledge */}
          <div className="child-privacy-pledge-banner">
            <ShieldCheck size={20} color="#16a34a" />
            <p>
              <strong>Child Privacy & Dignity Pledge:</strong> Beneficiary names and identifying details are anonymized or shared with explicit legal guardian authorization to safeguard every child's safety and fundamental dignity.
            </p>
          </div>

          {/* Dynamic Category Filter Tabs & Live Search */}
          <div className="stories-filter-search-row">
            <div className="category-filter-bar">
              <button 
                type="button"
                className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Stories
              </button>
              <button 
                type="button"
                className={`filter-btn ${selectedCategory === 'education' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('education')}
              >
                Education
              </button>
              <button 
                type="button"
                className={`filter-btn ${selectedCategory === 'healthcare' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('healthcare')}
              >
                Healthcare
              </button>
              <button 
                type="button"
                className={`filter-btn ${selectedCategory === 'arts' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('arts')}
              >
                Arts & Expression
              </button>
              <button 
                type="button"
                className={`filter-btn ${selectedCategory === 'digital' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('digital')}
              >
                Digital Literacy
              </button>
              <button 
                type="button"
                className={`filter-btn ${selectedCategory === 'community' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('community')}
              >
                Community Impact
              </button>
            </div>

            <div className="stories-search-box">
              <Search size={16} className="stories-search-icon" />
              <input 
                type="text" 
                placeholder="Search stories by name, place, topic..." 
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                aria-label="Search stories"
              />
              {searchKeyword && (
                <button type="button" className="btn-clear-search" onClick={() => setSearchKeyword('')}>
                  &times;
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED STORY SPOTLIGHT HERO CARD */}
      {!searchKeyword && selectedCategory === 'all' && (
        <section className="section-padding bg-peach-light spotlight-section">
          <div className="container">
            <div className="spotlight-card">
              <div className="spotlight-img-col">
                <img src={spotlightStory.image} alt={spotlightStory.title} className="spotlight-img" />
                <span className="spotlight-badge">Featured Spotlight</span>
              </div>
              <div className="spotlight-info-col">
                <div className="spotlight-meta-row">
                  <span className="badge-pill badge-orange">{spotlightStory.tag}</span>
                  <span className="spotlight-loc">
                    <MapPin size={14} /> {spotlightStory.location}
                  </span>
                </div>
                <h2 className="spotlight-title">{spotlightStory.title}</h2>
                <blockquote className="spotlight-quote">
                  {spotlightStory.quote}
                </blockquote>
                <p className="spotlight-summary">{spotlightStory.summary}</p>
                <button 
                  type="button" 
                  className="btn-primary btn-read-spotlight"
                  onClick={() => setActiveStory(spotlightStory)}
                >
                  Read Full Inspiring Story <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. STORIES CARDS GRID */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="stories-grid-header">
            <h3>Showing {filteredStories.length} Impact Stories</h3>
            <div className="stories-view-mode-toggle">
              <button
                type="button"
                className={`mode-btn ${isPaginatedView ? 'active' : ''}`}
                onClick={() => setIsPaginatedView(true)}
              >
                Paginated View
              </button>
              <button
                type="button"
                className={`mode-btn ${!isPaginatedView ? 'active' : ''}`}
                onClick={() => setIsPaginatedView(false)}
              >
                View All
              </button>
            </div>
          </div>

          {filteredStories.length === 0 ? (
            <div className="stories-empty-state">
              <Heart size={44} color="#a89f98" />
              <h4>No stories found</h4>
              <p>No stories matched your filter or search keywords "{searchKeyword}".</p>
              <button 
                type="button" 
                className="btn-outline" 
                onClick={() => { setSelectedCategory('all'); setSearchKeyword(''); }}
              >
                Clear Filters & Search
              </button>
            </div>
          ) : (
            <>
              <div className="stories-cards-grid">
                {displayedStories.map((story) => (
                  <article key={story.id} className="story-card">
                    <div className="story-card-image-wrap">
                      <img src={story.image} alt={story.title} className="story-card-img" loading="lazy" />
                    </div>

                    <div className="story-card-body">
                      <div className="story-meta-row">
                        <span className="story-tag-badge">{story.tag}</span>
                        <span className="story-location-tag">
                          <MapPin size={13} color="#796e67" /> {story.location}
                        </span>
                      </div>

                      <h3 className="story-title">{story.title}</h3>
                      <p className="story-summary">{story.summary}</p>

                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <button 
                          type="button" 
                          className="btn-read-more"
                          onClick={() => setActiveStory(story)}
                          aria-label={`Preview full story about ${story.title}`}
                        >
                          Quick Preview <ChevronDown size={16} />
                        </button>
                        <Link
                          to={`/our-stories/${story.id}`}
                          className="btn-read-more"
                          style={{ textDecoration: 'none' }}
                          aria-label={`Open full story page for ${story.title}`}
                        >
                          Full Page <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {isPaginatedView && totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  totalItems={filteredStories.length}
                  pageSize={pageSize}
                />
              )}
            </>
          )}
        </div>
      </section>

      {/* 3. VIDEO STORIES */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Video Stories</h2>
            <p className="section-subtitle">
              Watch the impact unfold in real-time.
            </p>
          </div>

          <div className="video-stories-grid">
            {videoStories.map((vid) => (
              <div 
                key={vid.id} 
                className="video-story-card"
                onClick={() => setActiveVideo(vid)}
                role="button"
                tabIndex="0"
                onKeyDown={(e) => { if (e.key === 'Enter') setActiveVideo(vid); }}
                aria-label={`Play video: ${vid.title}`}
              >
                <div className="video-thumbnail-wrap">
                  <img src={vid.thumbnail} alt={vid.title} className="video-thumb" loading="lazy" />
                  <div className="video-play-btn-circle">
                    <Play size={24} fill="#e86014" color="#e86014" />
                  </div>
                </div>
                <div className="video-card-info">
                  <h3 className="video-card-title">{vid.title}</h3>
                  <span className="video-duration">{vid.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CHANGEMAKERS */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Changemakers</h2>
            <p className="section-subtitle">
              Meet the dedicated team and volunteers driving our mission forward.
            </p>
          </div>

          <div className="changemakers-grid">
            {changemakers.map((person) => (
              <div key={person.id} className="changemaker-card">
                <div className="changemaker-avatar-wrap">
                  <img src={person.avatar} alt={person.name} className="changemaker-avatar" loading="lazy" />
                </div>
                <h3 className="changemaker-name">{person.name}</h3>
                <span className="changemaker-role">{person.role}</span>
                <p className="changemaker-bio">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VOICE OF THE COMMUNITY */}
      <section className="section-padding bg-warm">
        <div className="container">
          <div className="section-title-wrap">
            <h2 className="section-title">Voice of the Community</h2>
          </div>

          <div className="testimonials-grid">
            {communityQuotes.map((item) => (
              <div key={item.id} className="testimonial-quote-card">
                <span className="quote-badge">“</span>
                <p className="testimonial-text">{item.quote}</p>
                <div className="testimonial-author-row">
                  <span className="quote-dash">&mdash;</span>
                  <strong>{item.author}</strong>, <span className="author-loc">{item.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PHOTO GALLERY (GLIMPSES FROM THE FIELD) */}
      <section className="section-padding bg-white" id="gallery">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">
              <ImageIcon size={14} /> Visual Dispatches
            </span>
            <h2 className="section-title">Glimpses From the Field</h2>
            <p className="section-subtitle">
              Moments of discovery, joy, and empowerment captured across our classrooms, clinics, and art spaces.
            </p>
          </div>

          <div className="stories-gallery-grid">
            {galleryPhotos.map((photo) => (
              <div 
                key={photo.id} 
                className="gallery-item-card"
                onClick={() => setSelectedGalleryPhoto(photo)}
                role="button"
                tabIndex="0"
                aria-label={`View photo: ${photo.caption}`}
              >
                <div className="gallery-img-wrap">
                  <img src={photo.image} alt={photo.caption} className="gallery-thumb-img" loading="lazy" />
                  <span className="gallery-tag">{photo.tag}</span>
                  <div className="gallery-overlay">
                    <Eye size={24} color="#ffffff" />
                  </div>
                </div>
                <p className="gallery-caption">{photo.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Detail Modal with Circular Navigation */}
      <StoryDetailModal 
        story={activeStory} 
        isOpen={Boolean(activeStory)} 
        onClose={() => setActiveStory(null)} 
        onPrev={handlePrevStory}
        onNext={handleNextStory}
      />

      {/* Video Modal */}
      <VideoModal 
        video={activeVideo} 
        isOpen={Boolean(activeVideo)} 
        onClose={() => setActiveVideo(null)} 
      />

      {/* Photo Lightbox Preview Modal */}
      {selectedGalleryPhoto && (
        <div 
          className="modal-backdrop" 
          onClick={() => setSelectedGalleryPhoto(null)} 
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-content photo-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedGalleryPhoto(null)}>
              &times;
            </button>
            <img src={selectedGalleryPhoto.image} alt={selectedGalleryPhoto.caption} className="lightbox-img" />
            <div className="lightbox-caption-box">
              <span className="badge-pill badge-orange">{selectedGalleryPhoto.tag}</span>
              <p>{selectedGalleryPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
