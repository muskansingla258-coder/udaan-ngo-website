import React, { useState, useCallback, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Context Provider (Context API for global saved books, RSVPs, custom events)
import { AppProvider } from './context/AppContext';

// Shared Layout Components (Eagerly loaded shell)
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import VolunteerPledgeModal from './components/VolunteerPledgeModal';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy-loaded Route Pages (Performance Optimization: Code Splitting + Suspense)
const Home = lazy(() => import('./pages/Home'));
const Contact = lazy(() => import('./pages/Contact'));
const WhatWeDo = lazy(() => import('./pages/WhatWeDo'));
const ProgramDetail = lazy(() => import('./pages/ProgramDetail'));
const OurStories = lazy(() => import('./pages/OurStories'));
const StoryDetail = lazy(() => import('./pages/StoryDetail'));
const Impact = lazy(() => import('./pages/Impact'));
const GetInvolved = lazy(() => import('./pages/GetInvolved'));
const Partners = lazy(() => import('./pages/Partners'));
const ActivityCalendar = lazy(() => import('./pages/ActivityCalendar'));
const LearningHub = lazy(() => import('./pages/LearningHub'));
const Help = lazy(() => import('./pages/Help'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const VolunteerLogin = lazy(() => import('./pages/VolunteerLogin'));
const NotFound = lazy(() => import('./pages/NotFound'));

const lazyNamed = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })));

// Lazy-loaded Nested Volunteer Portal Components
const VolunteerPortalLayout = lazyNamed(() => import('./pages/VolunteerPortal'), 'VolunteerPortalLayout');
const VolunteerDashboardTab = lazyNamed(() => import('./pages/VolunteerPortal'), 'VolunteerDashboardTab');
const VolunteerPassportTab = lazyNamed(() => import('./pages/VolunteerPortal'), 'VolunteerPassportTab');
const VolunteerSavedTab = lazyNamed(() => import('./pages/VolunteerPortal'), 'VolunteerSavedTab');

import './App.css';

function PageSuspenseFallback() {
  return (
    <div className="page-suspense-loader" role="status" aria-live="polite">
      <div className="suspense-spinner" />
      <p>Loading Udaan page...</p>
    </div>
  );
}

/**
 * App.jsx (Main Router & Application Shell)
 * 
 * State Architecture & Syllabus Concepts:
 * - AppProvider wrapping component tree (Global Context API state for RSVPs, saved books, custom activities)
 * - Zustand Store integration (Volunteer Action Passport, reactive navbar badge, VolunteerPortal auth)
 * - Dynamic routes with useParams (/our-stories/:storyId, /what-we-do/:programId)
 * - Nested routes with <Outlet /> (/volunteer-portal/*) & ProtectedRoute guard
 * - Performance optimization: React.lazy + Suspense code splitting & memoized Toast/callbacks
 * - ErrorBoundary around routed pages for graceful runtime-error handling
 * - Universal 404 catch-all route & legacy redirects
 */
export default function App() {
  // First part of the URL (e.g. "learning-hub") - used to reset the
  // ErrorBoundary when the user moves to a different page
  const location = useLocation();
  const pageKey = location.pathname.split('/')[1];
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const closeToast = useCallback(() => {
    setToast({ message: '', type: 'success' });
  }, []);

  return (
    <AppProvider>
      <div className="app-layout">
        {/* Scroll restore on route navigation */}
        <ScrollToTop />

        {/* Shared Navigation Bar */}
        <Navbar />

        {/* Main Viewport Routed Content with Code-Splitting Suspense */}
        <div className="app-main-content">
          {/* ErrorBoundary: shows a friendly message if a page crashes (key resets it on page change) */}
          <ErrorBoundary key={pageKey}>
            <Suspense fallback={<PageSuspenseFallback />}>
              <Routes>
                {/* Core Platform Routes */}
                <Route path="/" element={<Home showToast={showToast} />} />
                <Route path="/what-we-do" element={<WhatWeDo />} />
                <Route path="/what-we-do/:programId" element={<ProgramDetail />} />
                <Route path="/our-stories" element={<OurStories />} />
                <Route path="/our-stories/:storyId" element={<StoryDetail />} />
                <Route path="/impact" element={<Impact showToast={showToast} />} />
                <Route path="/get-involved" element={<GetInvolved showToast={showToast} />} />
                <Route path="/contact" element={<Contact showToast={showToast} />} />

                {/* Feature & Community Routes */}
                <Route path="/partners" element={<Partners showToast={showToast} />} />
                <Route path="/activity-calendar" element={<ActivityCalendar showToast={showToast} />} />
                <Route path="/learning-hub" element={<LearningHub showToast={showToast} />} />
                <Route path="/help" element={<Help />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />

                {/* Protected Route Gate & Nested Volunteer Portal Routes */}
                <Route path="/volunteer-login" element={<VolunteerLogin showToast={showToast} />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/volunteer-portal" element={<VolunteerPortalLayout showToast={showToast} />}>
                    <Route index element={<VolunteerDashboardTab />} />
                    <Route path="passport" element={<VolunteerPassportTab showToast={showToast} />} />
                    <Route path="saved" element={<VolunteerSavedTab showToast={showToast} />} />
                  </Route>
                </Route>

                {/* Decommissioned Routes Gracefully Redirected (Zero Broken Links) */}
                <Route path="/donation-centre" element={<Navigate to="/get-involved" replace />} />
                <Route path="/transparency" element={<Navigate to="/impact" replace />} />

                {/* Universal 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </div>

        {/* Shared Footer */}
        <Footer onSubscribeSuccess={(msg) => showToast(msg, 'success')} />

        {/* Global Zustand Volunteer Passport Modal */}
        <VolunteerPledgeModal showToast={showToast} />

        {/* Global Toast Notifications */}
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      </div>
    </AppProvider>
  );
}
