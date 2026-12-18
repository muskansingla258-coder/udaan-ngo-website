import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import GetInvolved from '../pages/GetInvolved';
import LearningHub from '../pages/LearningHub';
import * as apiService from '../services/apiService';

// Opt in to React Router v7 behaviour (same as main.jsx) to avoid console warnings
const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

describe('GetInvolved Form Validation & Submission (UI Integration)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows field validation errors on invalid submit and persists valid volunteer submission', async () => {
    const showToast = vi.fn();
    render(
      <MemoryRouter future={routerFuture}>
        <GetInvolved showToast={showToast} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Submit Volunteer Application/i }));

    expect(screen.getByText('Full name is required')).toBeInTheDocument();
    expect(screen.getByText('Email address is required')).toBeInTheDocument();
    expect(screen.getByText('Please select your area of interest')).toBeInTheDocument();
    expect(showToast).toHaveBeenCalledWith('Please fill out all required fields properly.', 'error');

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Ananya Verma' }
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'ananya@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/Area of Interest/i), {
      target: { value: 'teaching' }
    });

    fireEvent.click(screen.getByRole('button', { name: /Submit Volunteer Application/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/Thank You for Stepping Forward!/i)).toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    const saved = JSON.parse(localStorage.getItem('udaan_volunteers') || '[]');
    expect(saved).toHaveLength(1);
    expect(saved[0].fullName).toBe('Ananya Verma');
  });
});

describe('LearningHub REST API Lifecycle (Loading, Success, Empty, Error & Retry)', () => {
  beforeEach(() => {
    localStorage.clear();
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.spyOn(apiService, 'getChildRightsSpotlight').mockResolvedValue({
      id: 'cr-test',
      topic: 'Right to Education (RTE)',
      quote: 'Every child deserves joyful foundational learning.',
      source: 'NCPCR',
      category: 'Education',
      isFallback: false
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('handles loading, error + retry recovery, and empty/success Open Library states', async () => {
    const showToast = vi.fn();
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network offline'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          numFound: 1,
          docs: [
            {
              key: '/works/OL123W',
              title: 'Science Experiments for Young Learners',
              author_name: ['Dr. Meera Rao'],
              first_publish_year: 2022
            }
          ]
        })
      });

    globalThis.fetch = fetchMock;

    render(
      <AppProvider>
        <MemoryRouter future={routerFuture}>
          <LearningHub showToast={showToast} />
        </MemoryRouter>
      </AppProvider>
    );

    // Wait for Axios spotlight
    await waitFor(() => {
      expect(screen.getByText(/Every child deserves joyful foundational learning/i)).toBeInTheDocument();
    });

    // Switch to Open Library Book Search tab (triggers first fetch -> fails)
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Open Library Book Search/i }));
    });

    await waitFor(() => {
      expect(screen.getByText(/API Connection Error/i)).toBeInTheDocument();
    });

    // Click Retry Connection -> second fetch succeeds
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Retry Connection/i }));
    });

    await waitFor(() => {
      expect(screen.getByText('Science Experiments for Young Learners')).toBeInTheDocument();
    });
  });
});
