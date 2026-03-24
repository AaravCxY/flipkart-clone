import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiArrowLeft } from 'react-icons/fi';
import './NotFound.css';

export default function NotFound() {
  return (
    <motion.div
      className="notfound"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="notfound__container">
        <div className="notfound__code">404</div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="notfound__actions">
          <Link to="/" className="notfound__btn notfound__btn--primary">
            <FiHome /> Go Home
          </Link>
          <Link to="/products" className="notfound__btn notfound__btn--outline">
            <FiArrowLeft /> Browse Products
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
