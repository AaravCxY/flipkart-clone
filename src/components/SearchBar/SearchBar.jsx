import { useState, useEffect } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useDebounce } from '../../hooks/useDebounce';
import './SearchBar.css';

export default function SearchBar({ onSearch, placeholder = 'Search for products, brands and more', initialValue = '' }) {
  const [query, setQuery] = useState(initialValue);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  const handleClear = () => {
    setQuery('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <form className="sb" onSubmit={handleSubmit}>
      <span className="sb__icon">
        <FiSearch />
      </span>
      <input
        type="text"
        className="sb__input"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search products"
      />
      {query && (
        <button
          type="button"
          className="sb__clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}
      <button type="submit" className="sb__submit" aria-label="Search">
        <FiSearch />
      </button>
    </form>
  );
}
