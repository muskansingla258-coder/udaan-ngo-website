import axios from 'axios';

/**
 * apiService.js
 * 
 * Demonstrates:
 * - REST API consumption with Axios
 * - Axios instance configuration with timeouts
 * - Async state, loading states, retry logic, and error handling
 * - REST API consumption with the native fetch() API
 * - Graceful fallback data ensuring production-grade reliability
 */

// REST API endpoints used by the app
export const QUOTES_API_URL = 'https://dummyjson.com/quotes/random';
export const OPEN_LIBRARY_SEARCH_URL = 'https://openlibrary.org/search.json';

// 1. Configured Axios Client (exported so tests can mock it)
export const apiClient = axios.create({
  timeout: 8000,
  headers: {
    'Accept': 'application/json'
  }
});

// Fallback facts & stories for offline/network retry demonstration
export const fallbackChildRightsFacts = [
  {
    id: 'cr-1',
    topic: 'Right to Education (RTE)',
    quote: 'Every child has the fundamental constitutional right to free and compulsory elementary education under Article 21-A.',
    source: 'National Commission for Protection of Child Rights (NCPCR)',
    category: 'Education'
  },
  {
    id: 'cr-2',
    topic: 'Nutrition & Growth',
    quote: 'Foundational nourishment in the first 1,000 days of life forms the permanent bedrock of brain development and immunity.',
    source: 'UNICEF India Child Nutrition Framework',
    category: 'Healthcare'
  },
  {
    id: 'cr-3',
    topic: 'Digital Equity for Girls',
    quote: 'Equipping rural adolescent girls with coding and digital literacy reduces school dropout rates by over 74%.',
    source: 'Udaan Grassroots Field Survey 2024',
    category: 'Digital Literacy'
  },
  {
    id: 'cr-4',
    topic: 'Safe Learning Spaces',
    quote: 'Child protection is not merely a policy; it is the non-negotiable right of every child to grow free from fear and exploitation.',
    source: 'POCSO Guidelines & Child Rights Charter',
    category: 'Protection'
  }
];

/**
 * Fetch with retry mechanism using Axios
 */
export async function fetchWithRetry(apiFn, retries = 2, delayMs = 1000) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await apiFn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        // Wait before next retry attempt
        await new Promise((res) => setTimeout(res, delayMs * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

/**
 * Fetch a "Daily Insight" quote from the DummyJSON Quotes REST API (Axios).
 * Endpoint: GET https://dummyjson.com/quotes/random -> { id, quote, author }
 * If the API is unreachable, we return one of our own curated child-rights
 * facts instead, so the page never shows a broken card.
 */
export async function getChildRightsSpotlight() {
  const fetcher = async () => {
    const response = await apiClient.get(QUOTES_API_URL);
    const { id, quote, author } = response.data || {};

    // Validate the response before using it
    if (!quote) {
      throw new Error('Unexpected response format');
    }

    return {
      id: `quote-${id}`,
      topic: 'Inspirational Wisdom',
      quote,
      source: author || 'Unknown',
      category: 'Inspiration',
      isFallback: false
    };
  };

  try {
    return await fetchWithRetry(fetcher, 1, 800);
  } catch (err) {
    // Graceful offline fallback: pick a random curated fact from fallback data
    const randomFact = fallbackChildRightsFacts[Math.floor(Math.random() * fallbackChildRightsFacts.length)];
    return { ...randomFact, isFallback: true };
  }
}

/**
 * Search children's books using the Open Library Search REST API (native fetch).
 * Returns { books, total }. Throws an Error if the request fails,
 * so the calling component can show its error state.
 */
export async function searchBooks(query, page = 1, limit = 12) {
  const url = `${OPEN_LIBRARY_SEARCH_URL}?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`;

  const res = await fetch(url);

  // fetch() does NOT throw for 404/500, so we check res.ok ourselves
  if (!res.ok) {
    throw new Error(`Open Library API responded with status ${res.status}`);
  }

  const data = await res.json();
  return {
    books: data.docs || [],
    total: data.numFound || 0
  };
}
