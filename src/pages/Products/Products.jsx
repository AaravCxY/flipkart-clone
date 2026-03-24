import { useState, useMemo, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX, FiRefreshCw, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useProducts } from '../../hooks/useProducts';
import { useDebounce } from '../../hooks/useDebounce';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import Filters from '../../components/Filters/Filters';
import SearchBar from '../../components/SearchBar/SearchBar';
import './Products.css';

/* ── Category tabs config ── */
const CATEGORY_TABS = [
  { key: '', label: 'All' },
  { key: 'electronics', label: 'Electronics' },
  { key: "men's clothing", label: "Men's Clothing" },
  { key: "women's clothing", label: "Women's Clothing" },
  { key: 'jewelery', label: 'Jewelery' },
];

/* ── Sort options ── */
const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' },
  { value: 'newest', label: 'Newest' },
];

export default function Products() {
  const { products, loading, error, refetch } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [searchText, setSearchText] = useState('');
  const [filterResetKey, setFilterResetKey] = useState(0);
  const debouncedSearch = useDebounce(searchText, 300);

  // Read category from URL params on mount
  const urlCategory = searchParams.get('category') || '';
  const urlSearch = searchParams.get('search') || '';

  // Active category tab (from URL or user click)
  const [activeTab, setActiveTab] = useState(urlCategory);

  // Sidebar filter state
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 1000],
    minRating: 0,
  });

  // Sync URL category param → active tab on mount / URL change
  useEffect(() => {
    setActiveTab(urlCategory);
  }, [urlCategory]);

  // Seed local search from URL ?search= on mount
  useEffect(() => {
    if (urlSearch) setSearchText(urlSearch);
  }, []); // only on mount

  /* ── Tab click handler ── */
  const handleTabClick = (key) => {
    setActiveTab(key);
    const params = new URLSearchParams(searchParams);
    if (key) {
      params.set('category', key);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  /* ── Inline search handler (from SearchBar) ── */
  const handleSearch = useCallback((query) => {
    setSearchText(query);
  }, []);

  /* ── Sidebar filter handler ── */
  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  /* ── Filtered + Sorted products ── */
  const displayProducts = useMemo(() => {
    let result = [...products];

    // 1. Category tab filter
    if (activeTab) {
      result = result.filter((p) => p.category === activeTab);
    }

    // 2. Sidebar category checkboxes (additive when tab is "All")
    if (!activeTab && filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    // 3. Price range
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // 4. Rating
    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating.rate >= filters.minRating);
    }

    // 5. Search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // 6. Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break; // relevance = API order
    }

    return result;
  }, [products, activeTab, filters, debouncedSearch, sortBy]);

  /* ── Error state ── */
  if (error) {
    return (
      <div className="products__error-page">
        <div className="products__error-icon">⚠️</div>
        <h2>Something went wrong</h2>
        <p>Failed to load products. Please try again.</p>
        <button className="products__retry-btn" onClick={refetch}>
          <FiRefreshCw /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="products">
      <div className="products__container">
        {/* ═══ LEFT SIDEBAR ═══ */}
        <div className={`products__sidebar-wrap ${showFilters ? 'products__sidebar-wrap--open' : ''}`}>
          <div className="products__sidebar-overlay" onClick={() => setShowFilters(false)} />
          <div className="products__sidebar">
            <button className="products__close-filters" onClick={() => setShowFilters(false)}>
              <FiX />
            </button>
            <Filters onChange={handleFiltersChange} initialFilters={filters} resetKey={filterResetKey} />
          </div>
        </div>

        {/* ═══ MAIN CONTENT ═══ */}
        <main className="products__main">

          {/* ── Search Bar ── */}
          <div className="products__search-row">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search within results…"
              initialValue={urlSearch}
            />
            <button className="products__mobile-filter-btn" onClick={() => setShowFilters(true)}>
              <FiFilter /> Filters
            </button>
          </div>

          {/* ── Category Tabs ── */}
          <div className="products__tabs">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                className={`products__tab ${activeTab === tab.key ? 'products__tab--active' : ''}`}
                onClick={() => handleTabClick(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── Sort Bar ── */}
          <div className="products__sortbar">
            <p className="products__result-count">
              Showing <strong>{displayProducts.length}</strong> of{' '}
              <strong>{products.length}</strong> products
              {activeTab && <> in <strong className="products__active-cat">{activeTab}</strong></>}
              {debouncedSearch && <> matching "<strong>{debouncedSearch}</strong>"</>}
            </p>
            <div className="products__sort-wrap">
              <span className="products__sort-label">Sort By:</span>
              <select
                className="products__sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ── Product Grid or Empty State ── */}
          {!loading && displayProducts.length === 0 ? (
            <motion.div
              className="products__empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="products__empty-illustration">
                <div className="products__empty-box">📦</div>
                <div className="products__empty-magnifier">🔍</div>
              </div>
              <h3>No results found</h3>
              <p>Try adjusting your filters, search query, or browse a different category.</p>
              <div className="products__empty-actions">
                <button
                  className="products__empty-btn"
                  onClick={() => {
                    setActiveTab('');
                    setSearchText('');
                    setSortBy('relevance');
                    setSearchParams({});
                    setFilterResetKey((k) => k + 1);
                  }}
                >
                  Clear All Filters
                </button>
                <button className="products__empty-btn products__empty-btn--outline" onClick={() => handleTabClick('')}>
                  Browse All Products
                </button>
              </div>
            </motion.div>
          ) : (
            <ProductGrid products={displayProducts} loading={loading} />
          )}
        </main>
      </div>
    </div>
  );
}
