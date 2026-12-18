import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import App from '../App';
import { createAppStore } from '../store/store';
import * as apiService from '../services/apiService';

// Opt in to React Router v7 behaviour (same as main.jsx)
const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

// Every public page of the app (static, dynamic and redirect routes)
const publicPages = [
  '/',
  '/what-we-do',
  '/what-we-do/education',
  '/our-stories',
  '/our-stories/aisha-tech',
  '/impact',
  '/get-involved',
  '/contact',
  '/partners',
  '/activity-calendar',
  '/learning-hub',
  '/help',
  '/privacy',
  '/terms',
  '/volunteer-login'
];

function renderAt(path) {
  return render(
    <Provider store={createAppStore()}>
      <MemoryRouter initialEntries={[path]} future={routerFuture}>
        <App />
      </MemoryRouter>
    </Provider>
  );
}

describe('App Smoke Test: every route renders without crashing', () => {
  beforeEach(() => {
    localStorage.clear();
    // Browser APIs that jsdom does not provide
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    window.scrollTo = vi.fn();
    // Never hit the real network in tests
    vi.spyOn(apiService, 'getChildRightsSpotlight').mockResolvedValue({
      id: 'cr-1',
      topic: 'Test',
      quote: 'Test quote',
      source: 'Test',
      category: 'Test',
      isFallback: true
    });
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ numFound: 0, docs: [] })
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(publicPages)('renders %s inside the shared layout', async (path) => {
    renderAt(path);

    // Wait for the lazy-loaded page (code-split chunk) to replace the Suspense loader
    const pageMain = await screen.findByRole('main', {}, { timeout: 10000 });
    expect(pageMain).toBeInTheDocument();
    expect(screen.queryByText(/Something went wrong/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Page Not Found/i)).not.toBeInTheDocument();
  }, 15000);

  it('shows the 404 page for an unknown URL', async () => {
    renderAt('/this-page-does-not-exist');
    expect(await screen.findByText(/Page Not Found/i)).toBeInTheDocument();
  });

  it('redirects the old /transparency link to the Impact page', async () => {
    renderAt('/transparency');
    await screen.findByRole('main', {}, { timeout: 10000 });
    expect(screen.queryByText(/Page Not Found/i)).not.toBeInTheDocument();
  }, 15000);

  it('pledging a role on Home updates the Redux store, Navbar badge and Passport modal', async () => {
    renderAt('/');

    // Default state: 1 pledged role
    expect(await screen.findByRole('button', { name: /Open Volunteer Passport \(1 pledged\)/i }, { timeout: 10000 })).toBeInTheDocument();

    // Pledge the first available role on the Home page
    fireEvent.click(screen.getAllByRole('button', { name: /Pledge This Role/i })[0]);
    const badge = screen.getByRole('button', { name: /Open Volunteer Passport \(2 pledged\)/i });
    expect(badge).toBeInTheDocument();

    // Open the passport modal from the Navbar (dispatch(openPledgeModal()))
    fireEvent.click(badge);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Escape closes it (dispatch(closePledgeModal()))
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  }, 15000);
});
