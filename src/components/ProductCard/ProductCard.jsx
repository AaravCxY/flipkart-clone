import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice, truncateText } from '../../utils/helpers';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const originalPrice = product.price * 1.25;
  const discountPercent = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <motion.div
      className="pc"
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      layout
    >
      {/* Wishlist Toggle */}
      <button
        className={`pc__wishlist-btn ${wishlisted ? 'pc__wishlist-btn--active' : ''}`}
        onClick={handleWishlistToggle}
        title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        aria-label={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        {wishlisted ? <FaHeart /> : <FiHeart />}
        {wishlisted && <span className="pc__wishlist-label">In Wishlist</span>}
      </button>

      <Link to={`/products/${product.id}`} className="pc__link">
        {/* Image */}
        <div className="pc__img-wrap">
          <img src={product.image} alt={product.title} className="pc__img" loading="lazy" />
          {/* Category Badge */}
          <span className="pc__category-badge">{product.category}</span>
        </div>

        {/* Info */}
        <div className="pc__body">
          <h3 className="pc__title">{truncateText(product.title, 55)}</h3>

          {/* Rating */}
          <div className="pc__rating-row">
            <span className={`pc__rating-badge ${product.rating.rate >= 4 ? 'pc__rating-badge--high' : product.rating.rate >= 3 ? 'pc__rating-badge--mid' : 'pc__rating-badge--low'}`}>
              {product.rating.rate} <FiStar />
            </span>
            <span className="pc__rating-count">({product.rating.count})</span>
          </div>

          {/* Pricing */}
          <div className="pc__pricing">
            <span className="pc__price">{formatPrice(product.price)}</span>
            <span className="pc__original">{formatPrice(originalPrice)}</span>
            <span className="pc__discount">{discountPercent}% off</span>
          </div>

          <p className="pc__delivery">Free delivery</p>
        </div>
      </Link>

      {/* Add to Cart */}
      <button className="pc__atc-btn" onClick={handleAddToCart}>
        <FiShoppingCart />
        <span>Add to Cart</span>
      </button>
    </motion.div>
  );
}

export default memo(ProductCard);
