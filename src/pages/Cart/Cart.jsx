import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../../hooks/useCart';
import { formatPrice, truncateText } from '../../utils/helpers';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  /* ── Pricing calculations ── */
  const discountPercent = 10;
  const originalTotal = cartTotal / (1 - discountPercent / 100);
  const discount = originalTotal - cartTotal;
  const orderTotal = cartTotal;

  return (
    <div className="cart">
      <div className="cart__container">
        {/* ──────── Left: Cart Items ──────── */}
        <div className="cart__items-section">
          <div className="cart__items-header">
            <h1>
              <FiShoppingBag /> My Cart ({cartCount})
            </h1>
          </div>

          {cartItems.length === 0 ? (
            <div className="cart__empty-wrap">
              <EmptyState
                icon={<FiShoppingCart />}
                title="Your cart is empty"
                subtitle="Add items to your cart and they will appear here"
                actionLabel="Shop Now"
                actionTo="/products"
              />
            </div>
          ) : (
            <>
              <div className="cart__items-list">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      className="cart__item"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 60, height: 0, marginTop: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      layout
                    >
                      <Link to={`/products/${item.id}`} className="cart__item-img-link">
                        <div className="cart__item-img">
                          <img src={item.image} alt={item.title} />
                        </div>
                      </Link>

                      <div className="cart__item-details">
                        <Link to={`/products/${item.id}`} className="cart__item-title">
                          {truncateText(item.title, 60)}
                        </Link>
                        <p className="cart__item-category">{item.category}</p>

                        <div className="cart__item-pricing">
                          <span className="cart__item-price">
                            {formatPrice(item.price)}
                          </span>
                          <span className="cart__item-original">
                            {formatPrice(item.price / (1 - discountPercent / 100))}
                          </span>
                          <span className="cart__item-discount">
                            {discountPercent}% off
                          </span>
                        </div>

                        <div className="cart__item-controls">
                          <div className="cart__qty">
                            <button
                              className="cart__qty-btn"
                              disabled={item.quantity <= 1}
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                            >
                              <FiMinus />
                            </button>
                            <span className="cart__qty-value">
                              {item.quantity}
                            </span>
                            <button
                              className="cart__qty-btn"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                            >
                              <FiPlus />
                            </button>
                          </div>
                          <button
                            className="cart__remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <FiTrash2 /> Remove
                          </button>
                        </div>
                      </div>

                      <div className="cart__item-subtotal">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Continue Shopping */}
              <Link to="/products" className="cart__continue-shopping">
                <FiArrowLeft /> Continue Shopping
              </Link>
            </>
          )}
        </div>

        {/* ──────── Right: Order Summary ──────── */}
        {cartItems.length > 0 && (
          <div className="cart__summary">
            <h3 className="cart__summary-title">PRICE DETAILS</h3>

            <div className="cart__summary-row">
              <span>Price ({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
              <span>{formatPrice(originalTotal)}</span>
            </div>

            <div className="cart__summary-row cart__summary-row--green">
              <span>Discount</span>
              <span>−{formatPrice(discount)}</span>
            </div>

            <div className="cart__summary-row">
              <span>Delivery Charges</span>
              <span className="cart__free">FREE</span>
            </div>

            <div className="cart__summary-total">
              <span>Total Amount</span>
              <span>{formatPrice(orderTotal)}</span>
            </div>

            <p className="cart__savings">
              You will save {formatPrice(discount)} on this order
            </p>

            <Link to="/checkout" className="cart__checkout-btn">
              Place Order
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
