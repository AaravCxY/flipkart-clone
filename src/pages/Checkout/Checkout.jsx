import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { FiCheck, FiMapPin } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';
import './Checkout.css';

const schema = yup.object().shape({
  fullName: yup.string().required('Full name is required').min(3, 'Name must be at least 3 characters'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^[0-9]{10}$/, 'Enter a valid 10-digit phone number'),
  address: yup.string().required('Address is required').min(10, 'Address must be at least 10 characters'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  pincode: yup
    .string()
    .required('Pincode is required')
    .matches(/^[0-9]{6}$/, 'Enter a valid 6-digit pincode'),
});

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  /* ── Pricing ── */
  const subtotal = cartTotal;
  const discountPercent = 10;
  const discount = subtotal * (discountPercent / 100);
  const discountedTotal = subtotal - discount;
  const gstPercent = 18;
  const gst = discountedTotal * (gstPercent / 100);
  const grandTotal = discountedTotal + gst;

  /* ── Auto-navigate home 2s after order placed ── */
  useEffect(() => {
    if (orderPlaced) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [orderPlaced, navigate]);

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const id = uuidv4().slice(0, 8).toUpperCase();
    setOrderId(id);
    clearCart();
    setOrderPlaced(true);
    toast.success('Order placed successfully!');
  };

  /* ── Redirect to cart if empty (and order not just placed) ── */
  if (cartItems.length === 0 && !orderPlaced) {
    return <Navigate to="/cart" replace />;
  }

  if (orderPlaced) {
    return (
      <div className="checkout">
        <div className="checkout__container">
          <motion.div
            className="checkout__success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
          >
            <div className="checkout__success-icon">
              <FiCheck />
            </div>
            <h1>Order Confirmed!</h1>
            <p className="checkout__order-id">Order ID: #{orderId}</p>
            <p>Your order has been placed successfully. Redirecting to Home…</p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="checkout"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="checkout__container">
        {/* ═══ LEFT — Order Summary ═══ */}
        <div className="checkout__summary">
          <h3 className="checkout__summary-title">ORDER SUMMARY</h3>

          <div className="checkout__summary-items">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout__summary-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <p className="checkout__summary-item-name">
                    {item.title.length > 35 ? item.title.slice(0, 35) + '…' : item.title}
                  </p>
                  <p className="checkout__summary-item-qty">Qty: {item.quantity}</p>
                  <p className="checkout__summary-item-price">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout__summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="checkout__summary-row checkout__summary-row--green">
            <span>Discount ({discountPercent}%)</span>
            <span>−{formatPrice(discount)}</span>
          </div>
          <div className="checkout__summary-row">
            <span>GST ({gstPercent}%)</span>
            <span>+{formatPrice(gst)}</span>
          </div>
          <div className="checkout__summary-row">
            <span>Delivery</span>
            <span className="checkout__free">FREE</span>
          </div>
          <div className="checkout__summary-total">
            <span>Grand Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </div>
        </div>

        {/* ═══ RIGHT — Delivery Form ═══ */}
        <form className="checkout__form" onSubmit={handleSubmit(onSubmit)}>
          <div className="checkout__section">
            <h2 className="checkout__section-title">
              <FiMapPin /> Delivery Address
            </h2>
            <div className="checkout__field-grid">
              <div className="checkout__field">
                <label>Full Name</label>
                <input type="text" {...register('fullName')} placeholder="John Doe" />
                {errors.fullName && <p className="checkout__error">{errors.fullName.message}</p>}
              </div>
              <div className="checkout__field">
                <label>Email</label>
                <input type="email" {...register('email')} placeholder="john@example.com" />
                {errors.email && <p className="checkout__error">{errors.email.message}</p>}
              </div>
              <div className="checkout__field">
                <label>Phone</label>
                <input type="tel" {...register('phone')} placeholder="9876543210" />
                {errors.phone && <p className="checkout__error">{errors.phone.message}</p>}
              </div>
              <div className="checkout__field checkout__field--full">
                <label>Address</label>
                <textarea {...register('address')} placeholder="House No, Street, Landmark" rows={3} />
                {errors.address && <p className="checkout__error">{errors.address.message}</p>}
              </div>
              <div className="checkout__field">
                <label>City</label>
                <input type="text" {...register('city')} placeholder="Mumbai" />
                {errors.city && <p className="checkout__error">{errors.city.message}</p>}
              </div>
              <div className="checkout__field">
                <label>State</label>
                <input type="text" {...register('state')} placeholder="Maharashtra" />
                {errors.state && <p className="checkout__error">{errors.state.message}</p>}
              </div>
              <div className="checkout__field">
                <label>Pincode</label>
                <input type="text" {...register('pincode')} placeholder="400001" />
                {errors.pincode && <p className="checkout__error">{errors.pincode.message}</p>}
              </div>
            </div>
          </div>

          <button type="submit" className="checkout__submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Placing Order…' : `Confirm Order — ${formatPrice(grandTotal)}`}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
