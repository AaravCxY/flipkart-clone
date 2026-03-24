import { useState, useEffect, useCallback } from 'react';
import { FiStar, FiX } from 'react-icons/fi';
import { useCategories } from '../../hooks/useProducts';
import './Filters.css';

export default function Filters({ onChange, initialFilters = {}, resetKey = 0 }) {
  const { categories, loading: categoriesLoading } = useCategories();

  const [selectedCategories, setSelectedCategories] = useState(
    initialFilters.categories || []
  );
  const [priceRange, setPriceRange] = useState(
    initialFilters.priceRange || [0, 1000]
  );
  const [minRating, setMinRating] = useState(
    initialFilters.minRating || 0
  );

  /* Reset all filters when the parent signals a reset via key change */
  useEffect(() => {
    if (resetKey > 0) {
      setSelectedCategories([]);
      setPriceRange([0, 1000]);
      setMinRating(0);
    }
  }, [resetKey]);

  const emitChange = useCallback(() => {
    if (onChange) {
      onChange({
        categories: selectedCategories,
        priceRange,
        minRating,
      });
    }
  }, [onChange, selectedCategories, priceRange, minRating]);

  useEffect(() => {
    emitChange();
  }, [emitChange]);

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handlePriceChange = (e) => {
    const value = Number(e.target.value);
    setPriceRange([0, value]);
  };

  const handleRatingToggle = () => {
    setMinRating((prev) => (prev >= 4 ? 0 : 4));
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
    setPriceRange([0, 1000]);
    setMinRating(0);
  };

  const hasActiveFilters =
    selectedCategories.length > 0 || priceRange[1] < 1000 || minRating > 0;

  return (
    <aside className="filters">
      {/* Header */}
      <div className="filters__header">
        <h3 className="filters__title">Filters</h3>
        {hasActiveFilters && (
          <button className="filters__clear-all" onClick={handleClearAll}>
            <FiX /> Clear All
          </button>
        )}
      </div>

      {/* Category Checkboxes */}
      <div className="filters__section">
        <h4 className="filters__section-title">Category</h4>
        {categoriesLoading ? (
          <div className="filters__loading">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="filters__skeleton-line" />
            ))}
          </div>
        ) : (
          <div className="filters__checkbox-list">
            {categories.map((category) => (
              <label key={category} className="filters__checkbox">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                />
                <span className="filters__checkmark" />
                <span className="filters__checkbox-label">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range Slider */}
      <div className="filters__section">
        <h4 className="filters__section-title">Price Range</h4>
        <div className="filters__price-range">
          <input
            type="range"
            className="filters__slider"
            min="0"
            max="1000"
            step="10"
            value={priceRange[1]}
            onChange={handlePriceChange}
          />
          <div className="filters__price-labels">
            <span>$0</span>
            <span className="filters__price-value">${priceRange[1]}</span>
          </div>
          <div className="filters__price-bar">
            <div
              className="filters__price-fill"
              style={{ width: `${(priceRange[1] / 1000) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="filters__section">
        <h4 className="filters__section-title">Customer Rating</h4>
        <button
          className={`filters__rating-btn ${minRating >= 4 ? 'filters__rating-btn--active' : ''}`}
          onClick={handleRatingToggle}
        >
          <span className="filters__rating-stars">
            4 <FiStar /> & above
          </span>
          {minRating >= 4 && <FiX className="filters__rating-clear" />}
        </button>
      </div>
    </aside>
  );
}
