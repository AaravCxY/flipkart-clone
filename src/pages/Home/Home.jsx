import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiRefreshCw, FiChevronRight } from 'react-icons/fi';
import {
  FiSmartphone, FiMonitor, FiHeadphones, FiWatch,
} from 'react-icons/fi';
import {
  GiClothes, GiDiamondRing, GiSofa, GiRunningShoe,
} from 'react-icons/gi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useProducts } from '../../hooks/useProducts';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Home.css';

/* ── Banner data ── */
const banners = [
  {
    id: 1,
    gradient: 'linear-gradient(135deg, #1a237e 0%, #283593 40%, #3949ab 100%)',
    accent: '#ffab40',
    title: 'Up to 80% Off',
    subtitle: 'on Electronics & Gadgets',
    tag: 'BIG BILLION DAYS',
    cta: 'Shop Now',
  },
  {
    id: 2,
    gradient: 'linear-gradient(135deg, #004d40 0%, #00695c 40%, #00897b 100%)',
    accent: '#ffd54f',
    title: 'Fashion Week Sale',
    subtitle: 'Top Brands at Min. 40% Off',
    tag: 'TRENDING NOW',
    cta: 'Explore Fashion',
  },
  {
    id: 3,
    gradient: 'linear-gradient(135deg, #b71c1c 0%, #c62828 40%, #e53935 100%)',
    accent: '#fff',
    title: 'Jewellery Fest',
    subtitle: 'Premium Collections Starting ₹499',
    tag: 'LIMITED OFFER',
    cta: 'Discover Deals',
  },
];

/* ── Category tabs ── */
const categoryTabs = [
  { name: 'electronics', label: 'Electronics', Icon: FiMonitor, color: '#1565c0' },
  { name: "men's clothing", label: "Men's Fashion", Icon: GiClothes, color: '#2e7d32' },
  { name: "women's clothing", label: "Women's Fashion", Icon: GiRunningShoe, color: '#c2185b' },
  { name: 'jewelery', label: 'Jewellery', Icon: GiDiamondRing, color: '#f57f17' },
];

/* ── Animation variants ── */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Home() {
  const { products, loading, error, refetch } = useProducts();
  const [topDeals, setTopDeals] = useState([]);
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      // Top Deals: best-rated 8 products
      const byRating = [...products].sort((a, b) => b.rating.rate - a.rating.rate);
      setTopDeals(byRating.slice(0, 8));

      // Trending Now: 4 featured products (lowest price with decent rating)
      const affordable = [...products]
        .filter((p) => p.rating.rate >= 3)
        .sort((a, b) => a.price - b.price);
      setTrending(affordable.slice(0, 4));
    }
  }, [products]);

  return (
    <div className="home">
      {/* ═══════════════════════════════════════════
          1. HERO BANNER CAROUSEL
         ═══════════════════════════════════════════ */}
      <section className="home__hero">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="home__swiper"
        >
          {banners.map((b) => (
            <SwiperSlide key={b.id}>
              <div className="home__banner" style={{ background: b.gradient }}>
                <div className="home__banner-inner">
                  <motion.div
                    className="home__banner-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  >
                    <span className="home__banner-tag" style={{ color: b.accent }}>{b.tag}</span>
                    <h1 className="home__banner-title">{b.title}</h1>
                    <p className="home__banner-subtitle">{b.subtitle}</p>
                    <Link to="/products" className="home__banner-cta" style={{ background: b.accent, color: b.accent === '#fff' ? '#b71c1c' : '#1a1a2e' }}>
                      {b.cta} <FiArrowRight />
                    </Link>
                  </motion.div>
                  <div className="home__banner-decor">
                    <div className="home__banner-circle" style={{ borderColor: b.accent }} />
                    <div className="home__banner-circle home__banner-circle--sm" style={{ borderColor: b.accent }} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ═══════════════════════════════════════════
          2. CATEGORY TABS ROW
         ═══════════════════════════════════════════ */}
      <motion.section
        className="home__cattabs"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="home__container">
          <div className="home__cattabs-scroll">
            {categoryTabs.map((cat) => (
              <Link
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                key={cat.name}
                className="home__cattab"
              >
                <motion.div
                  className="home__cattab-icon"
                  style={{ background: `${cat.color}14`, color: cat.color }}
                  whileHover={{ scale: 1.12, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <cat.Icon />
                </motion.div>
                <span className="home__cattab-label">{cat.label}</span>
                <FiChevronRight className="home__cattab-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════
          3. TOP DEALS — horizontal scroll
         ═══════════════════════════════════════════ */}
      <motion.section
        className="home__section"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="home__container">
          <div className="home__section-header">
            <div>
              <h2 className="home__section-title">Top Deals</h2>
              <p className="home__section-sub">Best-rated products at unbeatable prices</p>
            </div>
            <Link to="/products" className="home__view-all">
              View All <FiArrowRight />
            </Link>
          </div>

          {error ? (
            <div className="home__error">
              <p>Failed to load products</p>
              <button className="home__retry-btn" onClick={refetch}>
                <FiRefreshCw /> Retry
              </button>
            </div>
          ) : loading ? (
            <div className="home__hscroll">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="home__skeleton-card">
                  <div className="home__skeleton-img" />
                  <div className="home__skeleton-body">
                    <div className="home__skeleton-line home__skeleton-line--lg" />
                    <div className="home__skeleton-line home__skeleton-line--sm" />
                    <div className="home__skeleton-line home__skeleton-line--md" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="home__hscroll">
              {topDeals.map((product) => (
                <div className="home__hscroll-item" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════
          4. TRENDING NOW — 2×2 grid
         ═══════════════════════════════════════════ */}
      <motion.section
        className="home__section home__section--trending"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="home__container">
          <div className="home__section-header">
            <div>
              <h2 className="home__section-title">Trending Now</h2>
              <p className="home__section-sub">Hot picks you don't want to miss</p>
            </div>
            <Link to="/products" className="home__view-all">
              View All <FiArrowRight />
            </Link>
          </div>

          {error ? (
            <div className="home__error">
              <p>Failed to load products</p>
              <button className="home__retry-btn" onClick={refetch}>
                <FiRefreshCw /> Retry
              </button>
            </div>
          ) : loading ? (
            <div className="home__trending-grid">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="home__skeleton-card">
                  <div className="home__skeleton-img" />
                  <div className="home__skeleton-body">
                    <div className="home__skeleton-line home__skeleton-line--lg" />
                    <div className="home__skeleton-line home__skeleton-line--sm" />
                    <div className="home__skeleton-line home__skeleton-line--md" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="home__trending-grid">
              {trending.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════
          PROMO FOOTER BANNER
         ═══════════════════════════════════════════ */}
      <motion.section
        className="home__promo"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="home__container">
          <div className="home__promo-card">
            <div className="home__promo-content">
              <span className="home__promo-tag">DEALS OF THE DAY</span>
              <h2>Grab the Best Deals Before They're Gone!</h2>
              <Link to="/products" className="home__promo-cta">
                Shop Now <FiArrowRight />
              </Link>
            </div>
            <div className="home__promo-decor" />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
