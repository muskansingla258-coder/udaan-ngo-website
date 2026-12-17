import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, ShieldCheck, Quote } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { featuredStories } from '../data/storiesData';
import Breadcrumbs from '../components/Breadcrumbs';
import './StoryDetail.css';

/**
 * StoryDetail Page (Dynamic Route: /our-stories/:storyId)
 * Syllabus Concepts Demonstrated:
 * - Dynamic routing & `useParams()` hook
 * - Programmatic navigation (`useNavigate`)
 * - Graceful 404/fallback handling for invalid route params
 */
export default function StoryDetail() {
  const { storyId } = useParams();
  const navigate = useNavigate();

  const storyIndex = featuredStories.findIndex((s) => s.id === storyId);
  const story = storyIndex !== -1 ? featuredStories[storyIndex] : null;

  useDocumentTitle(story ? story.title : 'Story Not Found');

  if (!story) {
    return (
      <main className="story-detail-page">
        <Breadcrumbs items={[{ label: 'Our Stories', path: '/our-stories' }, { label: 'Not Found' }]} />
        <section className="section-padding">
          <div className="container story-not-found-box">
            <h1>Story Not Found</h1>
            <p>We couldn't find an impact story matching ID <code>{storyId}</code>.</p>
            <Link to="/our-stories" className="btn-primary">
              <ArrowLeft size={16} /> Back to All Stories
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const prevStory = featuredStories[(storyIndex - 1 + featuredStories.length) % featuredStories.length];
  const nextStory = featuredStories[(storyIndex + 1) % featuredStories.length];

  return (
    <main className="story-detail-page">
      <Breadcrumbs
        items={[
          { label: 'Our Stories', path: '/our-stories' },
          { label: story.title }
        ]}
      />

      <section className="section-padding">
        <div className="container story-detail-container">
          <button
            type="button"
            className="btn-outline sd-back-btn"
            onClick={() => navigate('/our-stories')}
          >
            <ArrowLeft size={16} /> Back to Stories
          </button>

          <article className="story-detail-card">
            <div className="sd-hero-image-wrap">
              <img src={story.image} alt={story.title} className="sd-hero-img" />
              <span className="badge-pill badge-orange sd-tag">{story.tag}</span>
            </div>

            <div className="sd-body">
              <div className="sd-meta-row">
                <span className="sd-location">
                  <MapPin size={15} color="#e86014" /> {story.location}
                </span>
                <span className="sd-privacy">
                  <ShieldCheck size={15} color="#16a34a" /> Verified & Safeguarded Story
                </span>
              </div>

              <h1 className="sd-title">{story.title}</h1>

              <blockquote className="sd-quote">
                <Quote size={20} color="#e86014" />
                <span>{story.quote}</span>
              </blockquote>

              <p className="sd-summary">{story.summary}</p>
              <p className="sd-full-text">{story.fullStory}</p>

              <div className="sd-nav-footer">
                <Link to={`/our-stories/${prevStory.id}`} className="btn-outline sd-nav-link">
                  <ArrowLeft size={16} /> Previous: {prevStory.title}
                </Link>
                <Link to={`/our-stories/${nextStory.id}`} className="btn-primary sd-nav-link">
                  Next: {nextStory.title} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
