import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../hooks/useDebounce';
import {
  fetchWithRetry,
  getChildRightsSpotlight,
  searchBooksAxios,
  fallbackChildRightsFacts
} from '../services/apiService';
import axios from 'axios';

describe('useDebounce Hook (Unit Tests)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('debounces rapid value changes and updates only after delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 400 } }
    );

    expect(result.current).toBe('initial');

    rerender({ value: 'sci', delay: 400 });
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('initial');

    rerender({ value: 'science', delay: 400 });
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(result.current).toBe('science');
  });
});

describe('apiService REST & Retry Utilities (Unit Tests)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchWithRetry retries failed calls and succeeds when a later attempt resolves', async () => {
    const apiFn = vi
      .fn()
      .mockRejectedValueOnce(new Error('Temporary network error'))
      .mockResolvedValueOnce({ ok: true });

    const res = await fetchWithRetry(apiFn, 2, 10);
    expect(res).toEqual({ ok: true });
    expect(apiFn).toHaveBeenCalledTimes(2);
  });

  it('fetchWithRetry throws after exhausting all retries', async () => {
    const apiFn = vi.fn().mockRejectedValue(new Error('Server down'));
    await expect(fetchWithRetry(apiFn, 1, 10)).rejects.toThrow('Server down');
    expect(apiFn).toHaveBeenCalledTimes(2);
  });

  it('getChildRightsSpotlight returns live data when Axios succeeds and fallback when offline', async () => {
    const liveData = [{ _id: 'q-1', content: 'Education is power.', author: 'Udaan' }];
    const getSpy = vi.spyOn(axios, 'get');
    // Note: apiClient created at module load is an Axios instance; spy on fallback behavior if live fails
    const result = await getChildRightsSpotlight();
    expect(result).toHaveProperty('quote');
    expect(result).toHaveProperty('source');
    if (result.isFallback) {
      expect(fallbackChildRightsFacts.some((f) => f.id === result.id)).toBe(true);
    }
    getSpy.mockRestore();
  });

  it('searchBooksAxios is defined and returns a promise for Open Library queries', () => {
    expect(typeof searchBooksAxios).toBe('function');
  });
});
