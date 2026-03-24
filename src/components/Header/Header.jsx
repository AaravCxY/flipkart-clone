import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FiShoppingCart, FiHeart, FiMenu, FiX, FiUser, FiChevronDown,
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

export default function Header() {
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  /* Prevent scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleSearch = (query) => {
    if (query && query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="header__container">
        {/* ── Logo ── */}
        <Link to="/" className="header__logo">
          <span className="header__logo-text">Flipkart</span>
          <span className="header__logo-tagline">
            Explore <span className="header__logo-plus">Plus</span>
            <img
              src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header-plus-icon-v1-bec498.svg"
              alt=""
              className="header__plus-icon"
            />
          </span>
        </Link>

        {/* ── Search Bar ── */}
        <div className="header__search-wrap">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* ── Desktop Nav ── */}
        <nav className="header__nav">
          <button className="header__login-btn">
            <FiUser />
            <span>Login</span>
          </button>

          <Link to="/products" className="header__nav-link">
            Products
          </Link>

          <Link to="/wishlist" className="header__nav-link header__nav-link--icon">
            <FiHeart />
            {wishlistItems.length > 0 && (
              <motion.span
                className="header__badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={wishlistItems.length}
              >
                {wishlistItems.length}
              </motion.span>
            )}
            <span className="header__nav-label">Wishlist</span>
          </Link>

          <Link to="/cart" className="header__nav-link header__nav-link--icon">
            <FiShoppingCart />
            {cartCount > 0 && (
              <motion.span
                className="header__badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={cartCount}
              >
                {cartCount}
              </motion.span>
            )}
            <span className="header__nav-label">Cart</span>
          </Link>
        </nav>

        {/* ── Mobile Toggle ── */}
        <div className="header__mobile-actions">
          <Link to="/cart" className="header__mobile-cart">
            <FiShoppingCart />
            {cartCount > 0 && (
              <motion.span
                className="header__badge header__badge--mobile"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={`m-${cartCount}`}
              >
                {cartCount}
              </motion.span>
            )}
          </Link>
          <button
            className="header__mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="header__mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="header__mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="header__mobile-menu-header">
                <FiUser className="header__mobile-avatar" />
                <div>
                  <p className="header__mobile-greeting">Hello, User</p>
                  <button className="header__mobile-login-link">Login / Sign Up</button>
                </div>
                <button
                  className="header__mobile-close"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <FiX />
                </button>
              </div>

              <div className="header__mobile-search-wrap">
                <SearchBar onSearch={handleSearch} placeholder="Search for products…" />
              </div>

              <nav className="header__mobile-nav">
                <Link to="/" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
                <Link to="/products" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  Products
                </Link>
                <Link to="/wishlist" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <span>Wishlist</span>
                  {wishlistItems.length > 0 && (
                    <span className="header__mobile-badge">{wishlistItems.length}</span>
                  )}
                </Link>
                <Link to="/cart" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <span className="header__mobile-badge">{cartCount}</span>
                  )}
                </Link>
              </nav>

              <button className="header__mobile-login-btn" onClick={() => setMobileMenuOpen(false)}>
                <FiUser /> Login / Sign Up
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
