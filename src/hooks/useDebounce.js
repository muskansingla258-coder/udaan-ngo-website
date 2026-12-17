import { useState, useEffect } from 'react';

/**
 * useDebounce Hook
 * Delays updating a value until a specified delay has passed without new updates.
 * Syllabus Concepts Demonstrated:
 * - Custom React Hooks
 * - useEffect with cleanup timer
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
