import axios from 'axios';

/**
 * apiService.js
 * 
 * Demonstrates:
 * - REST API consumption with Axios
 * - Axios instance configuration with timeouts
 * - Async state, loading states, retry logic, and error handling
 * - Graceful fallback data ensuring production-grade reliability
 */

// 1. Configured Axios Client
const apiClient = axios.create({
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
 * Fetch Daily Child Welfare & Rights Fact/Quote
 */
export async function getChildRightsSpotlight() {
  const fetcher = async () => {
    // Attempt to fetch public educational quotes from Quotable API or return curated fact
    const response = await apiClient.get('https://api.quotable.io/quotes/random?tags=education|inspirational', {
      timeout: 4000
    });
      if (response.data && response.data[0]) {
      return {
        id: response.data[0]._id,
        topic: 'Inspirational Wisdom',
        quote: response.data[0].content,
        source: response.data[0].author,
        category: 'Inspiration',
        isFallback: false
      };
    }
    throw new Error('Unexpected response format');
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
 * Fetch books from Open Library using Axios with pagination and retry
 */
export async function searchBooksAxios(query, page = 1, limit = 8) {
  const url = `https://openlibrary.org/search.json`;
  
  const fetcher = async () => {
    const res = await apiClient.get(url, {
      params: {
        q: query,
        page,
        limit
      }
    });
    return res.data;
  };

  return await fetchWithRetry(fetcher, 1, 1000);
}
