import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { 
  BookOpen, Search, Filter, Bookmark, HelpCircle, 
  Sparkles, Clock, AlertCircle, RefreshCw, ExternalLink, 
  ChevronRight, ArrowRight, CheckCircle2, BookmarkCheck, X 
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import QuizCard from '../components/QuizCard';
import BookDetailModal from '../components/BookDetailModal';
import { getChildRightsSpotlight } from '../services/apiService';
import { learningTopics, educationalArticles, sampleQuizQuestions } from '../data/learningHubData';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import './LearningHub.css';

/**
 * Learning Hub Page
 * Syllabus Concepts Demonstrated:
 * - Multi-page SPA Navigation (/learning-hub)
 * - REST API integration using window.fetch() with Open Library Search API
 * - Asynchronous lifecycle: Loading, Success, Error/Retry, Empty states
 * - Pagination / Load More
 * - Search Debouncing with custom hook (useDebounce)
 * - Context API (saving bookmarks)
 * - Tabs & Accordion Reader
 */
export default function LearningHub({ showToast }) {
  useDocumentTitle('Learning Hub & Open Library');
  const { savedBooks } = useApp();

  // Active top-level tab: 'articles' | 'books' | 'quiz' | 'saved'
  const [activeTab, setActiveTab] = useState('articles');

  // Article filter & search states
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [articleSearch, setArticleSearch] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  // Open Library API state (Infinite Scroll)
  const [bookQuery, setBookQuery] = useState('children science');
  const debouncedBookQuery = useDebounce(bookQuery, 600);
  const [books, setBooks] = useState([]);
  const [bookLoading, setBookLoading] = useState(false);
  const [bookError, setBookError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalFound, setTotalFound] = useState(0);
  const [selectedBook, setSelectedBook] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef(null);
  const isFetchingRef = useRef(false);
  const pageRef = useRef(1);

  // Axios-Powered REST API State (Daily Child Rights Spotlight)
  const [spotlightData, setSpotlightData] = useState(null);
  const [spotlightLoading, setSpotlightLoading] = useState(false);
  const [spotlightError, setSpotlightError] = useState(null);

  // Fetch daily child rights spotlight using Axios
  const loadSpotlight = useCallback(async () => {
    setSpotlightLoading(true);
    setSpotlightError(null);
    try {
      const data = await getChildRightsSpotlight();
      setSpotlightData(data);
    } catch (err) {
      setSpotlightError('Unable to load live quote. Displaying verified grassroots fact.');
    } finally {
      setSpotlightLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSpotlight();
  }, [loadSpotlight]);

  // 1. Fetch books from Open Library REST API
  const fetchBooks = useCallback(async (query, pageNum = 1, append = false) => {
    if (!query.trim()) return;
    isFetchingRef.current = true;
    setBookLoading(true);
    setBookError(null);

    try {
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&page=${pageNum}&limit=12`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Open Library API responded with status ${res.status}`);
      }
      const data = await res.json();
      
      const newDocs = data.docs || [];
      const total = data.numFound || 0;
      setTotalFound(total);

      setBooks((prev) => {
        const nextBooks = append ? [...prev, ...newDocs] : newDocs;
        setHasMore(newDocs.length > 0 && nextBooks.length < total);
        return nextBooks;
      });
    } catch (err) {
      console.error('Open Library Fetch Error:', err);
      setBookError('Unable to connect to Open Library service. Please check your internet connection and try again.');
    } finally {
      setBookLoading(false);
      isFetchingRef.current = false;
    }
  }, []);

  // Fetch when debounced query changes
  useEffect(() => {
    if (activeTab === 'books' && debouncedBookQuery) {
      pageRef.current = 1;
      setPage(1);
      setHasMore(true);
      fetchBooks(debouncedBookQuery, 1, false);
    }
  }, [debouncedBookQuery, activeTab, fetchBooks]);

  // Infinite Scroll IntersectionObserver
  useEffect(() => {
    if (activeTab !== 'books' || !hasMore) return;
    const currentSentinel = sentinelRef.current;
    if (!currentSentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetchingRef.current && hasMore && books.length > 0) {
          const nextPage = pageRef.current + 1;
          pageRef.current = nextPage;
          setPage(nextPage);
          fetchBooks(debouncedBookQuery, nextPage, true);
        }
      },
      { threshold: 0.1, rootMargin: '300px' }
    );

    observer.observe(currentSentinel);

    return () => {
      if (currentSentinel) observer.unobserve(currentSentinel);
    };
  }, [activeTab, hasMore, books.length, debouncedBookQuery, fetchBooks]);

  // Filter educational articles
  const filteredArticles = useMemo(() => {
    return educationalArticles.filter((art) => {
      const matchesTopic = selectedTopic === 'all' || art.topic === selectedTopic;
      const q = articleSearch.toLowerCase().trim();
      const matchesSearch = 
        !q || 
        art.title.toLowerCase().includes(q) || 
        art.summary.toLowerCase().includes(q) ||
        art.topicLabel.toLowerCase().includes(q);

      return matchesTopic && matchesSearch;
    });
  }, [selectedTopic, articleSearch]);

  return (
    <main className="learning-hub-page">
      <Breadcrumbs items={[{ label: 'Learning Hub' }]} />

      {/* 1. HERO HEADER */}
      <section className="lh-hero-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="badge-pill badge-orange">
              <BookOpen size={14} /> Knowledge & Awareness
            </span>
            <h1 className="section-title">Udaan Learning Hub</h1>
            <p className="section-subtitle">
              Explore essential guides on child protection, digital safety, and nutrition.
              Discover children's literature via the global Open Library catalog, and test your knowledge with interactive quizzes.
            </p>
          </div>

          {/* Axios REST API Live Spotlight */}
          {spotlightLoading && !spotlightData && (
            <div className="lh-spotlight-card" role="status" aria-live="polite">
              <div className="spotlight-header-row">
                <span className="badge-pill badge-gold">
                  <RefreshCw size={13} className="spin-icon" /> Loading Live Axios Insight...
                </span>
              </div>
              <p className="lh-spotlight-quote">Fetching curated child rights spotlight via Axios client...</p>
            </div>
          )}

          {spotlightError && (
            <div className="lh-spotlight-card" role="alert">
              <div className="spotlight-header-row">
                <span className="badge-pill badge-orange">
                  <AlertCircle size={13} /> Spotlight Unavailable
                </span>
                <button
                  type="button"
                  className="btn-refresh-quote"
                  onClick={loadSpotlight}
                >
                  <RefreshCw size={13} /> Retry Axios Request
                </button>
              </div>
              <p className="lh-spotlight-quote">{spotlightError}</p>
            </div>
          )}

          {spotlightData && (
            <div className="lh-spotlight-card">
              <div className="spotlight-header-row">
                <span className="badge-pill badge-gold">
                  <Sparkles size={13} /> {spotlightData.topic} &bull;{' '}
                  {spotlightData.isFallback ? 'Offline Curated Fallback' : 'Live Axios Service'}
                </span>
                <button 
                  type="button" 
                  className="btn-refresh-quote"
                  onClick={loadSpotlight}
                  disabled={spotlightLoading}
                  title="Fetch fresh insight via Axios REST service"
                >
                  <RefreshCw size={13} className={spotlightLoading ? 'spin-icon' : ''} />
                  <span>{spotlightLoading ? 'Refreshing...' : 'New Insight'}</span>
                </button>
              </div>
              <blockquote className="lh-spotlight-quote">
                "{spotlightData.quote}"
              </blockquote>
              <div className="lh-spotlight-meta">
                <span>&mdash; {spotlightData.source}</span>
                <span className="category-tag">{spotlightData.category}</span>
              </div>
            </div>
          )}

          {/* Navigation Sub-Tabs */}
          <div className="lh-nav-tabs">
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'articles' ? 'active' : ''}`}
              onClick={() => setActiveTab('articles')}
            >
              <BookOpen size={18} /> Resource Articles
            </button>
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'books' ? 'active' : ''}`}
              onClick={() => setActiveTab('books')}
            >
              <ExternalLink size={18} /> Open Library Book Search
            </button>
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
            >
              <HelpCircle size={18} /> Interactive Quizzes
            </button>
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
              onClick={() => setActiveTab('saved')}
            >
              <BookmarkCheck size={18} /> Saved Resources ({savedBooks.length})
            </button>
          </div>
        </div>
      </section>

      {/* 2. TAB 1: RESOURCE ARTICLES */}
      {activeTab === 'articles' && (
        <section className="section-padding bg-white">
          <div className="container">
            {/* Filter Bar */}
            <div className="lh-filters-bar">
              <div className="lh-topic-tabs">
                {learningTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    className={`topic-btn ${selectedTopic === topic.id ? 'active' : ''}`}
                    onClick={() => setSelectedTopic(topic.id)}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <div className="lh-search-box">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search articles by title, topic..."
                  value={articleSearch}
                  onChange={(e) => setArticleSearch(e.target.value)}
                  aria-label="Search articles"
                />
                {articleSearch && (
                  <button type="button" className="clear-btn" onClick={() => setArticleSearch('')}>
                    &times;
                  </button>
                )}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="articles-cards-grid">
              {filteredArticles.map((art) => (
                <article key={art.id} className="article-card">
                  <div className="article-card-header">
                    <span className="badge-pill badge-orange">{art.topicLabel}</span>
                    <span className="article-read-time">
                      <Clock size={12} /> {art.readTime}
                    </span>
                  </div>

                  <h3 className="article-title">{art.title}</h3>
                  <p className="article-summary">{art.summary}</p>

                  <div className="article-age-badge">
                    <strong>Audience:</strong> {art.ageGroup}
                  </div>

                  <div className="article-takeaways-preview">
                    <h4>Key Highlights:</h4>
                    <ul>
                      {art.takeaways.map((point, idx) => (
                        <li key={idx}>
                          <CheckCircle2 size={14} color="#16a34a" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    type="button" 
                    className="btn-outline btn-read-article"
                    onClick={() => setActiveArticle(art)}
                  >
                    Read Full Guide <ArrowRight size={14} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. TAB 2: OPEN LIBRARY SEARCH REST API */}
      {activeTab === 'books' && (
        <section className="section-padding bg-warm">
          <div className="container">
            <div className="section-title-wrap">
              <span className="badge-pill badge-gold">REST API Integration</span>
              <h2 className="section-title">Open Library Educational Book Discovery</h2>
              <p className="section-subtitle">
                Search through millions of free open-access children's literature, science primers, and storybooks powered by the <strong>Open Library Public Search API</strong>.
              </p>
            </div>

            {/* Search Input */}
            <div className="api-search-container">
              <div className="api-search-input-wrap">
                <Search size={20} className="api-search-icon" />
                <input
                  type="text"
                  placeholder="Search books (e.g. science for kids, math puzzles, panchatantra, folktales)..."
                  value={bookQuery}
                  onChange={(e) => setBookQuery(e.target.value)}
                  className="api-search-input"
                  aria-label="Search Open Library books"
                />
              </div>

              {/* Sample Quick Searches */}
              <div className="api-quick-tags">
                <span>Try searching:</span>
                <button type="button" onClick={() => setBookQuery('children science')}>Children Science</button>
                <button type="button" onClick={() => setBookQuery('india folktales')}>Indian Folktales</button>
                <button type="button" onClick={() => setBookQuery('mathematics puzzles')}>Math Puzzles</button>
                <button type="button" onClick={() => setBookQuery('health nutrition')}>Nutrition</button>
              </div>
            </div>

            {/* Results / Loading / Error State Handling */}
            {bookLoading && books.length === 0 && (
              <div className="api-state-card">
                <RefreshCw size={36} className="spin-icon" color="#e86014" />
                <h4>Querying Open Library Database...</h4>
                <p>Retrieving catalog records and book cover metadata.</p>
              </div>
            )}

            {bookError && (
              <div className="api-state-card error-card">
                <AlertCircle size={36} color="#ef4444" />
                <h4>API Connection Error</h4>
                <p>{bookError}</p>
                <button 
                  type="button" 
                  className="btn-primary" 
                  onClick={() => fetchBooks(bookQuery, 1, false)}
                >
                  <RefreshCw size={16} /> Retry Connection
                </button>
              </div>
            )}

            {!bookLoading && !bookError && books.length === 0 && (
              <div className="api-state-card empty-card">
                <BookOpen size={40} color="#a89f98" />
                <h4>No Books Found</h4>
                <p>No titles matched your search query "{bookQuery}". Try different keywords.</p>
              </div>
            )}

            {/* Books Grid */}
            {books.length > 0 && (
              <div className="api-books-wrapper">
                <div className="books-result-header-row">
                  <div className="books-result-count">
                    <span>Showing {books.length} of {totalFound.toLocaleString()} catalog records &bull; Infinite Scroll</span>
                  </div>
                </div>

                <div className="books-grid">
                  {books.map((b, idx) => {
                    const coverUrl = b.cover_i
                      ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`
                      : 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80';
                    const author = b.author_name ? b.author_name[0] : 'Various Authors';

                    return (
                      <article 
                        key={`${b.key}-${idx}`} 
                        className="book-card-item"
                        onClick={() => setSelectedBook(b)}
                      >
                        <div className="book-card-cover-wrap">
                          <img 
                            src={coverUrl} 
                            alt={b.title} 
                            className="book-cover-img" 
                            loading="lazy"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80';
                            }}
                          />
                        </div>

                        <div className="book-card-info">
                          <h4 className="book-item-title">{b.title}</h4>
                          <p className="book-item-author">By {author}</p>
                          <span className="book-item-year">
                            {b.first_publish_year ? `First published: ${b.first_publish_year}` : 'Classic Edition'}
                          </span>

                          <button 
                            type="button" 
                            className="btn-view-book"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBook(b);
                            }}
                          >
                            View Details
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Infinite Scroll Sentinel & Real-time Status */}
                <div ref={sentinelRef} className="infinite-scroll-sentinel">
                  {bookLoading && (
                    <div className="infinite-scroll-loader">
                      <div className="infinite-spinner"></div>
                      <span>Loading more books from Open Library...</span>
                    </div>
                  )}
                  {!hasMore && books.length > 0 && (
                    <div className="infinite-scroll-end">
                      <span>✓ You have viewed all available {books.length} catalog records</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. TAB 3: INTERACTIVE QUIZZES */}
      {activeTab === 'quiz' && (
        <section className="section-padding bg-white">
          <div className="container">
            <div className="section-title-wrap">
              <span className="badge-pill badge-orange">Interactive Knowledge Check</span>
              <h2 className="section-title">Child Safety & Nutrition Challenge</h2>
              <p className="section-subtitle">
                Test your understanding of safe touch, balanced child nutrition, and online hygiene with instant feedback!
              </p>
            </div>

            <div className="quiz-wrapper-layout">
              <QuizCard questions={sampleQuizQuestions} quizTitle="Udaan Child Safety & Nutrition Quiz" />
            </div>
          </div>
        </section>
      )}

      {/* 5. TAB 4: SAVED RESOURCES */}
      {activeTab === 'saved' && (
        <section className="section-padding bg-white">
          <div className="container">
            <div className="section-title-wrap">
              <h2 className="section-title">Your Saved Reading List</h2>
              <p className="section-subtitle">
                Books and learning resources you've bookmarked for your studies or teaching sessions.
              </p>
            </div>

            {savedBooks.length === 0 ? (
              <div className="saved-empty-state">
                <Bookmark size={48} color="#a89f98" />
                <h4>No Saved Books Yet</h4>
                <p>Browse the Open Library tab and click "Bookmark Book" to save titles here.</p>
                <button 
                  type="button" 
                  className="btn-primary"
                  onClick={() => setActiveTab('books')}
                >
                  Explore Books
                </button>
              </div>
            ) : (
              <div className="saved-books-grid">
                {savedBooks.map((b) => {
                  const coverUrl = b.cover_i
                    ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`
                    : 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80';
                  const author = b.author_name ? b.author_name[0] : 'Author';

                  return (
                    <div key={b.key} className="saved-book-card" onClick={() => setSelectedBook(b)}>
                      <img src={coverUrl} alt={b.title} className="saved-book-cover" />
                      <div className="saved-book-info">
                        <h4>{b.title}</h4>
                        <p>{author}</p>
                        <button type="button" className="btn-outline btn-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Book Detail Modal */}
      <BookDetailModal
        book={selectedBook}
        isOpen={Boolean(selectedBook)}
        onClose={() => setSelectedBook(null)}
        showToast={showToast}
      />

      {/* Article Detail Modal / Reader */}
      {activeArticle && (
        <div 
          className="modal-backdrop" 
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-content article-reader-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveArticle(null)} aria-label="Close article">
              <X size={20} />
            </button>
            <span className="badge-pill badge-orange article-modal-badge">{activeArticle.topicLabel}</span>
            <h2 className="article-modal-title">{activeArticle.title}</h2>
            <div className="article-modal-meta">
              <span><Clock size={14} /> {activeArticle.readTime}</span>
              <span>Target: {activeArticle.ageGroup}</span>
            </div>

            <div className="article-modal-body">
              {activeArticle.content.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="article-modal-takeaways">
              <h4>Key Actionable Takeaways:</h4>
              <ul>
                {activeArticle.takeaways.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} color="#16a34a" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button type="button" className="btn-primary" onClick={() => setActiveArticle(null)}>
              Done Reading
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
