import { useState, useEffect } from 'react';

/**
 * useDebounce — returns a debounced value after the given delay.
 * Useful for search input optimization to avoid excessive API calls.
 *
 * @param {*} value — the value to debounce
 * @param {number} [delay=300] — debounce delay in milliseconds
 * @returns {*} the debounced value
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
