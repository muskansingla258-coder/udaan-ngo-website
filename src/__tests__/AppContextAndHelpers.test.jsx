import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, render, screen } from '@testing-library/react';
import { AppProvider, useApp } from '../context/AppContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { isValidEmail, isValidPhone, appendToStorageList } from '../utils/formHelpers';
import ErrorBoundary from '../components/ErrorBoundary';

// Wrap hooks in the provider so useApp() can read the context
const wrapper = ({ children }) => <AppProvider>{children}</AppProvider>;

describe('AppContext (Context API) - unit tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('creates, updates and deletes a custom activity (CRUD)', () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    // CREATE
    let created;
    act(() => {
      created = result.current.addCustomActivity({ title: 'Art Camp', location: 'Delhi' });
    });
    expect(result.current.customActivities).toHaveLength(1);
    expect(created.isCustom).toBe(true);

    // UPDATE
    act(() => {
      result.current.updateCustomActivity(created.id, { title: 'Art & Craft Camp' });
    });
    expect(result.current.customActivities[0].title).toBe('Art & Craft Camp');

    // DELETE (RSVP for the activity is cleaned up too)
    act(() => {
      result.current.toggleRSVP(created.id);
    });
    expect(result.current.isRSVPed(created.id)).toBe(true);
    act(() => {
      result.current.deleteCustomActivity(created.id);
    });
    expect(result.current.customActivities).toHaveLength(0);
    expect(result.current.isRSVPed(created.id)).toBe(false);
  });

  it('toggles a saved book and persists it to localStorage', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    const book = { key: '/works/OL1W', title: 'Panchatantra' };

    act(() => result.current.toggleBookmarkBook(book));
    expect(result.current.isBookSaved(book.key)).toBe(true);
    expect(JSON.parse(localStorage.getItem('udaan_saved_books'))).toHaveLength(1);

    act(() => result.current.toggleBookmarkBook(book));
    expect(result.current.isBookSaved(book.key)).toBe(false);
  });

  it('throws a helpful error when useApp is used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useApp())).toThrow('useApp must be used within an AppProvider');
    console.error.mockRestore();
  });
});

describe('useLocalStorage hook', () => {
  beforeEach(() => localStorage.clear());

  it('reads the initial value and saves updates to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', ['a']));
    expect(result.current[0]).toEqual(['a']);

    act(() => result.current[1](['a', 'b']));
    expect(JSON.parse(localStorage.getItem('test_key'))).toEqual(['a', 'b']);
  });
});

describe('formHelpers (input validation)', () => {
  it('validates email addresses', () => {
    expect(isValidEmail('student@college.edu')).toBe(true);
    expect(isValidEmail('  student@college.edu  ')).toBe(true);
    expect(isValidEmail('student@college')).toBe(false);
    expect(isValidEmail('not-an-email')).toBe(false);
  });

  it('validates phone numbers', () => {
    expect(isValidPhone('+91 98765 43210')).toBe(true);
    expect(isValidPhone('12345')).toBe(false);
    expect(isValidPhone('phone-number')).toBe(false);
  });

  it('appends entries to a localStorage list', () => {
    localStorage.clear();
    appendToStorageList('udaan_test_list', { id: 1 });
    appendToStorageList('udaan_test_list', { id: 2 });
    expect(JSON.parse(localStorage.getItem('udaan_test_list'))).toEqual([{ id: 1 }, { id: 2 }]);
  });
});

describe('ErrorBoundary', () => {
  function BrokenComponent() {
    throw new Error('Boom');
  }

  it('shows a friendly fallback instead of crashing the whole app', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Try Again/i })).toBeInTheDocument();
    console.error.mockRestore();
  });

  it('renders children normally when there is no error', () => {
    render(
      <ErrorBoundary>
        <p>All good</p>
      </ErrorBoundary>
    );
    expect(screen.getByText('All good')).toBeInTheDocument();
    expect(screen.queryByText(/Something went wrong/i)).not.toBeInTheDocument();
  });
});
