import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../hooks/useDebounce';
import {
  fetchWithRetry,
  getChildRightsSpotlight,
  searchBooks,
  apiClient,
  fallbackChildRightsFacts
} from '../services/apiService';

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

  it('getChildRightsSpotlight maps a live DummyJSON quote (success state)', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValue({
      data: { id: 7, quote: 'Education is power.', author: 'Udaan' }
    });

    const result = await getChildRightsSpotlight();
    expect(result.quote).toBe('Education is power.');
    expect(result.source).toBe('Udaan');
    expect(result.isFallback).toBe(false);
  });

  it('getChildRightsSpotlight returns a curated fallback fact when the API fails (error state)', async () => {
    vi.spyOn(apiClient, 'get').mockRejectedValue(new Error('Network down'));

    const result = await getChildRightsSpotlight();
    expect(result.isFallback).toBe(true);
    expect(fallbackChildRightsFacts.some((f) => f.id === result.id)).toBe(true);
  });

  it('searchBooks returns books and total count from Open Library', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ numFound: 1, docs: [{ key: '/works/OL1W', title: 'Panchatantra' }] })
    });

    const result = await searchBooks('panchatantra');
    expect(result.total).toBe(1);
    expect(result.books[0].title).toBe('Panchatantra');
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringContaining('q=panchatantra'));
  });

  it('searchBooks throws an error when the server responds with a bad status', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    await expect(searchBooks('science')).rejects.toThrow('status 500');
  });
});
