import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice, truncateText } from '../../utils/helpers';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Wishlist.css';

export default function Wishlist() {
  const { addToCart } = useCart();
  const { wishlistItems, removeFromWishlist } = useWishlist();

  const handleMoveToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  return (
    <motion.div
      className="wishlist"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="wishlist__container">
        <div className="wishlist__header">
          <h1>
            <FiHeart /> My Wishlist ({wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'})
          </h1>
        </div>

        {wishlistItems.length === 0 ? (
          <EmptyState
            icon={<FiHeart />}
            title="Save items you love"
            subtitle="Add items to your wishlist and they will show up here"
            actionLabel="Start Shopping"
            actionTo="/products"
          />
        ) : (
          <div className="wishlist__grid">
            <AnimatePresence>
              {wishlistItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="wishlist__card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, x: -60, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3 }}
                  layout
                >
                  <Link to={`/products/${item.id}`} className="wishlist__card-link">
                    <div className="wishlist__card-img">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="wishlist__card-info">
                      <h3>{truncateText(item.title, 50)}</h3>
                      <p className="wishlist__card-category">{item.category}</p>
                      <p className="wishlist__card-price">{formatPrice(item.price)}</p>
                    </div>
                  </Link>
                  <div className="wishlist__card-actions">
                    <button className="wishlist__move-btn" onClick={() => handleMoveToCart(item)}>
                      <FiShoppingCart /> Move to Cart
                    </button>
                    <button className="wishlist__remove-btn" onClick={() => removeFromWishlist(item.id)}>
                      <FiTrash2 />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
