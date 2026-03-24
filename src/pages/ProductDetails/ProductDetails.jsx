import { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiShoppingCart, FiHeart, FiStar, FiTruck, FiShield,
  FiRefreshCw, FiChevronRight, FiMinus, FiPlus, FiArrowLeft,
} from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/zoom';
import { useProduct } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice } from '../../utils/helpers';
import { SkeletonProductDetail } from '../../components/Skeleton/Skeleton';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const imgRef = useRef(null);

  /* ── Skeleton Loader ── */
  if (loading) {
    return <SkeletonProductDetail />;
  }

  /* ── 404 / Error State ── */
  if (error || !product) {
    return (
      <div className="pd__notfound">
        <div className="pd__notfound-icon">🔍</div>
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist or has been removed.</p>
        <div className="pd__notfound-actions">
          <button className="pd__notfound-back" onClick={() => navigate(-1)}>
            <FiArrowLeft /> Go Back
          </button>
          <Link to="/products" className="pd__notfound-browse">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const originalPrice = product.price * 1.2;
  const discountPercent = 17;

  // Generate fake thumbnail images (rotate hue slightly for variety)
  const thumbImages = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  /* ── Hover zoom handler ── */
  const handleMouseMove = (e) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  return (
    <div className="pd">
      <div className="pd__container">
        {/* ── Breadcrumb ── */}
        <nav className="pd__breadcrumb">
          <Link to="/">Home</Link>
          <FiChevronRight />
          <Link to="/products">Products</Link>
          <FiChevronRight />
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <FiChevronRight />
          <span>{product.title.length > 35 ? product.title.slice(0, 35) + '…' : product.title}</span>
        </nav>

        <div className="pd__content">
          {/* ═══════════════════════════════════
              LEFT COLUMN — Image Gallery (40%)
             ═══════════════════════════════════ */}
          <motion.div
            className="pd__left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
          >
            {/* Main Image with hover zoom */}
            <div
              className="pd__main-image-wrap"
              ref={imgRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={product.image}
                alt={product.title}
                className="pd__main-image"
                style={isZoomed ? {
                  transform: 'scale(2)',
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                } : {}}
              />
              {isZoomed && <div className="pd__zoom-lens" />}
            </div>

            {/* Thumbnail Gallery */}
            <div className="pd__thumbs-row">
              <Swiper
                modules={[Thumbs]}
                onSwiper={setThumbsSwiper}
                slidesPerView={3}
                spaceBetween={8}
                watchSlidesProgress
                className="pd__thumbs-swiper"
              >
                {thumbImages.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className={`pd__thumb ${i === 0 ? 'pd__thumb--active' : ''}`}>
                      <img src={img} alt={`View ${i + 1}`} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Action Buttons below image (Flipkart style) */}
            <div className="pd__image-actions">
              <button className="pd__action-btn pd__action-btn--cart" onClick={handleAddToCart}>
                <FiShoppingCart /> ADD TO CART
              </button>
              <button
                className={`pd__action-btn pd__action-btn--wishlist ${wishlisted ? 'pd__action-btn--wishlisted' : ''}`}
                onClick={handleWishlistToggle}
              >
                {wishlisted ? <FaHeart /> : <FiHeart />}
                {wishlisted ? 'WISHLISTED' : 'WISHLIST'}
              </button>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════
              RIGHT COLUMN — Product Info (60%)
             ═══════════════════════════════════ */}
          <motion.div
            className="pd__right"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            {/* Category Badge */}
            <span className="pd__cat-badge">{product.category}</span>

            {/* Title */}
            <h1 className="pd__title">{product.title}</h1>

            {/* Rating Row */}
            <div className="pd__rating-row">
              <span className={`pd__rating-badge ${product.rating.rate >= 4 ? '' : product.rating.rate >= 3 ? 'pd__rating-badge--mid' : 'pd__rating-badge--low'}`}>
                {product.rating.rate} <FiStar />
              </span>
              <span className="pd__rating-divider">|</span>
              <span className="pd__rating-count">
                {product.rating.count.toLocaleString()} Ratings & Reviews
              </span>
            </div>

            {/* Pricing */}
            <div className="pd__pricing">
              <span className="pd__price">{formatPrice(product.price)}</span>
              <span className="pd__original">{formatPrice(originalPrice)}</span>
              <span className="pd__discount-badge">{discountPercent}% off</span>
            </div>
            <p className="pd__tax-note">inclusive of all taxes</p>

            {/* Offers */}
            <div className="pd__offers">
              <h3>Available Offers</h3>
              <ul>
                <li><span className="pd__offer-tag">Bank Offer</span> 10% off on SBI Credit Card, up to ₹1,500. T&C apply</li>
                <li><span className="pd__offer-tag">Partner Offer</span> Sign up for Flipkart Pay Later & get ₹500 cashback</li>
                <li><span className="pd__offer-tag">Special Price</span> Get extra 5% off with no cost EMI/UPI</li>
                <li><span className="pd__offer-tag">Combo Offer</span> Buy 2 items save 5%; Buy 3+ save 10%</li>
              </ul>
            </div>

            {/* Delivery Info */}
            <div className="pd__delivery-row">
              <FiTruck className="pd__delivery-icon" />
              <div>
                <strong>Free delivery by Tomorrow</strong>
                <p>Order within 5hrs 30mins</p>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="pd__qty-section">
              <label className="pd__qty-label">Quantity</label>
              <div className="pd__qty-controls">
                <button
                  className="pd__qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <FiMinus />
                </button>
                <span className="pd__qty-value">{quantity}</span>
                <button className="pd__qty-btn" onClick={() => setQuantity((q) => q + 1)}>
                  <FiPlus />
                </button>
              </div>
            </div>

            {/* Services */}
            <div className="pd__services">
              <div className="pd__service-item">
                <FiRefreshCw />
                <div>
                  <strong>7 Day Replacement</strong>
                  <p>Easy replacement policy</p>
                </div>
              </div>
              <div className="pd__service-item">
                <FiShield />
                <div>
                  <strong>1 Year Warranty</strong>
                  <p>Brand warranty</p>
                </div>
              </div>
              <div className="pd__service-item">
                <FiTruck />
                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Available</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="pd__description">
              <h3>Product Description</h3>
              <p>{product.description}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
