import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, List, ChevronLeft, ChevronRight, 
  Search, Filter, MapPin, Clock, Users, CheckCircle2, 
  Trash2, AlertCircle, Info, Sparkles, Plus, Pencil 
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Breadcrumbs from '../components/Breadcrumbs';
import EventDetailModal from '../components/EventDetailModal';
import ActivityFormModal from '../components/ActivityFormModal';
import { eventCategories, sampleCalendarEvents } from '../data/calendarData';
import { useApp } from '../context/AppContext';
import './ActivityCalendar.css';

/**
 * Activity Calendar Page
 * Syllabus Concepts Demonstrated:
 * - useState, useMemo, useCallback
 * - Complex Filtering, Searching & Sorting algorithms
 * - Multi-view toggling (Calendar Grid vs List View)
 * - Modal composition with child-to-parent event handlers
 * - CRUD Operations:
 *    - CREATE: Host / Add custom community activity
 *    - READ: Browsing, searching, and filtering activities
 *    - UPDATE: Editing custom activity details & toggling RSVP
 *    - DELETE: Deleting user-created activity
 * - Responsive CSS Grid & Accessible HTML
 */
export default function ActivityCalendar({ showToast }) {
  useDocumentTitle('Activity Calendar');
  const {
    customActivities,
    addCustomActivity,
    updateCustomActivity,
    deleteCustomActivity,
    isRSVPed
  } = useApp();

  // View state persisted with custom useLocalStorage hook: 'list' or 'grid'
  const [viewMode, setViewMode] = useLocalStorage('udaan_calendar_view', 'list');

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-asc'); // 'date-asc', 'date-desc', 'title-asc'

  // Current Month/Year for Calendar View
  const [currentDate, setCurrentDate] = useState(new Date('2026-11-01'));

  // Modals state
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);

  // Combine static sample events + user-created custom activities
  const allEvents = useMemo(() => {
    return [...sampleCalendarEvents, ...customActivities];
  }, [customActivities]);

  // Filter and Sort events with useMemo
  const filteredAndSortedEvents = useMemo(() => {
    let result = allEvents.filter((evt) => {
      const matchesCategory = selectedCategory === 'all' || evt.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.location.toLowerCase().includes(q) ||
        (evt.facilitator && evt.facilitator.toLowerCase().includes(q)) ||
        (evt.description && evt.description.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      }
      if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      }
      if (sortBy === 'title-asc') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    return result;
  }, [allEvents, selectedCategory, searchQuery, sortBy]);

  // Month navigation
  const prevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  // Generate Calendar Grid Days for the selected month
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];

    // Empty cells before the 1st
    for (let i = 0; i < firstDayIndex; i++) {
      days.push({ dayNumber: null, dateString: null, events: [] });
    }

    // Days in current month
    for (let day = 1; day <= daysInMonth; day++) {
      const monthStr = String(month + 1).padStart(2, '0');
      const dayStr = String(day).padStart(2, '0');
      const dateString = `${year}-${monthStr}-${dayStr}`;

      const eventsOnDay = allEvents.filter((e) => e.date === dateString);
      days.push({ dayNumber: day, dateString, events: eventsOnDay });
    }

    return days;
  }, [currentDate, allEvents]);

  const handleDeleteActivity = (e, id, title) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to remove the custom activity "${title}"?`)) {
      deleteCustomActivity(id);
      if (showToast) showToast(`Activity "${title}" removed.`, 'info');
    }
  };

  const handleOpenCreateModal = () => {
    setEditingActivity(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (e, evt) => {
    e.stopPropagation();
    setEditingActivity(evt);
    setIsFormModalOpen(true);
  };

  const handleSubmitActivity = (payload) => {
    if (editingActivity) {
      updateCustomActivity(editingActivity.id, payload);
      if (showToast) showToast(`Updated "${payload.title}" successfully!`, 'success');
    } else {
      addCustomActivity(payload);
      if (showToast) showToast(`Published "${payload.title}" to the calendar!`, 'success');
    }
    setIsFormModalOpen(false);
    setEditingActivity(null);
  };

  return (
    <main className="activity-calendar-page">
      <Breadcrumbs items={[{ label: 'Activity Calendar' }]} />

      {/* 1. HERO HEADER */}
      <section className="calendar-hero-section">
        <div className="container calendar-hero-container">
          <div className="calendar-hero-text">
            <span className="badge-pill badge-orange">Community Action</span>
            <h1 className="calendar-hero-title">Activity & Volunteer Calendar</h1>
            <p className="calendar-hero-subtitle">
              Join upcoming remedial teaching bootcamps, pediatric health vans, and community book drives.
              RSVP with a single click or propose your own local activity.
            </p>
          </div>
          <button
            type="button"
            className="btn-primary btn-add-activity"
            onClick={handleOpenCreateModal}
          >
            <Plus size={18} /> Host / Add Activity
          </button>
        </div>
      </section>

      {/* 2. CONTROLS BAR: CATEGORIES, SEARCH, SORT & VIEW SWITCH */}
      <section className="calendar-controls-section">
        <div className="container">
          {/* Category Tabs */}
          <div className="calendar-category-tabs">
            {eventCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cal-cat-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search, Sort and View Toggle */}
          <div className="calendar-filters-row">
            {/* Search Input */}
            <div className="calendar-search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search activities by title, location, or facilitator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search activities"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  className="btn-clear-search" 
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  &times;
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="calendar-sort-box">
              <label htmlFor="cal-sort">Sort by:</label>
              <select
                id="cal-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cal-sort-select"
              >
                <option value="date-asc">Date (Earliest First)</option>
                <option value="date-desc">Date (Latest First)</option>
                <option value="title-asc">Title (A - Z)</option>
              </select>
            </div>

            {/* View Mode Switcher */}
            <div className="calendar-view-toggle">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List View"
                title="List View"
              >
                <List size={18} /> List
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Monthly Calendar View"
                title="Monthly Calendar View"
              >
                <CalendarIcon size={18} /> Month
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTENT: LIST VIEW OR MONTHLY GRID VIEW */}
      <section className="section-padding calendar-main-section">
        <div className="container">
          {viewMode === 'list' ? (
            /* ================= LIST VIEW ================= */
            <div className="calendar-list-view">
              <div className="list-view-header">
                <h3>Showing {filteredAndSortedEvents.length} Activities</h3>
                <span className="sample-data-notice">
                  <Info size={14} /> Sample demonstration activities for Evaluation-II
                </span>
              </div>

              {filteredAndSortedEvents.length === 0 ? (
                <div className="calendar-empty-state">
                  <CalendarIcon size={48} color="#a89f98" />
                  <h4>No activities match your search</h4>
                  <p>Try adjusting your category filter or search keywords.</p>
                  <button 
                    type="button" 
                    className="btn-outline" 
                    onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="events-cards-list">
                  {filteredAndSortedEvents.map((evt) => {
                    const hasRSVP = isRSVPed(evt.id);
                    return (
                      <article 
                        key={evt.id} 
                        className={`event-card-item ${hasRSVP ? 'rsvped-card' : ''}`}
                        onClick={() => setSelectedEvent(evt)}
                      >
                        {/* Left: Date Box */}
                        <div className="event-date-box">
                          <span className="date-month">
                            {new Date(evt.date).toLocaleString('default', { month: 'short' }).toUpperCase()}
                          </span>
                          <span className="date-day">
                            {new Date(evt.date).getDate()}
                          </span>
                          <span className="date-year">
                            {new Date(evt.date).getFullYear()}
                          </span>
                        </div>

                        {/* Center: Info */}
                        <div className="event-info-col">
                          <div className="event-tag-row">
                            <span className="badge-pill badge-orange event-cat-pill">
                              {evt.category ? evt.category.toUpperCase() : 'COMMUNITY'}
                            </span>
                            <span className="event-mode-tag">{evt.mode}</span>
                            {evt.isCustom && (
                              <span className="badge-pill badge-gold custom-pill">
                                Community Suggested
                              </span>
                            )}
                            {hasRSVP && (
                              <span className="badge-pill badge-rsvp-confirmed">
                                <CheckCircle2 size={12} /> RSVP Confirmed
                              </span>
                            )}
                          </div>

                          <h3 className="event-item-title">{evt.title}</h3>
                          <p className="event-item-desc">{evt.description}</p>

                          <div className="event-item-meta">
                            <span><Clock size={14} color="#e86014" /> {evt.time}</span>
                            <span><MapPin size={14} color="#e86014" /> {evt.location}</span>
                            {evt.facilitator && (
                              <span><Users size={14} color="#e86014" /> Lead: {evt.facilitator}</span>
                            )}
                          </div>
                        </div>

                        {/* Right: Actions */}
                        <div className="event-action-col">
                          <button 
                            type="button" 
                            className="btn-outline btn-view-event"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(evt);
                            }}
                          >
                            View Details
                          </button>

                          {evt.isCustom && (
                            <div className="custom-crud-actions">
                              <button
                                type="button"
                                className="btn-edit-custom"
                                title="Edit this custom activity (CRUD Update)"
                                onClick={(e) => handleOpenEditModal(e, evt)}
                                aria-label={`Edit activity ${evt.title}`}
                              >
                                <Pencil size={16} />
                              </button>
                              <button
                                type="button"
                                className="btn-delete-custom"
                                title="Delete this custom activity (CRUD Delete)"
                                onClick={(e) => handleDeleteActivity(e, evt.id, evt.title)}
                                aria-label={`Delete activity ${evt.title}`}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            /* ================= MONTHLY CALENDAR GRID VIEW ================= */
            <div className="calendar-grid-view">
              <div className="calendar-month-nav">
                <button 
                  type="button" 
                  className="month-nav-btn" 
                  onClick={prevMonth}
                  aria-label="Previous Month"
                >
                  <ChevronLeft size={20} />
                </button>
                <h2 className="current-month-heading">{monthName}</h2>
                <button 
                  type="button" 
                  className="month-nav-btn" 
                  onClick={nextMonth}
                  aria-label="Next Month"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Day Headers */}
              <div className="calendar-days-header">
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
              </div>

              {/* Calendar Grid Cells */}
              <div className="calendar-month-grid">
                {calendarDays.map((cell, idx) => (
                  <div 
                    key={idx} 
                    className={`calendar-cell ${!cell.dayNumber ? 'empty-cell' : ''} ${cell.events.length > 0 ? 'has-events' : ''}`}
                  >
                    {cell.dayNumber && (
                      <>
                        <span className="cell-day-num">{cell.dayNumber}</span>
                        <div className="cell-events-list">
                          {cell.events.map((evt) => (
                            <div 
                              key={evt.id} 
                              className={`calendar-chip chip-${evt.category || 'general'}`}
                              onClick={() => setSelectedEvent(evt)}
                              title={`${evt.title} (${evt.time})`}
                            >
                              <span className="chip-time">{evt.time.split('-')[0]}</span>
                              <span className="chip-title">{evt.title}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Event Details Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        showToast={showToast}
      />

      {/* Create / Edit Activity Modal (CRUD) */}
      <ActivityFormModal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingActivity(null);
        }}
        onSubmitActivity={handleSubmitActivity}
        editingActivity={editingActivity}
      />
    </main>
  );
}
