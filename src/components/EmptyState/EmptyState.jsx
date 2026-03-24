import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './EmptyState.css';

/**
 * Reusable EmptyState component.
 * @param {{ icon, title, subtitle, actionLabel, actionTo, onAction }} props
 *  - icon: string emoji OR React element (e.g. <FiHeart />)
 *  - actionTo: Link destination (renders a Link)
 *  - onAction: Click handler (renders a button)
 */
export default function EmptyState({
  icon = '📦',
  title = 'Nothing here yet',
  subtitle = '',
  actionLabel = '',
  actionTo = '',
  onAction,
}) {
  const isReactIcon = typeof icon !== 'string';

  return (
    <motion.div
      className="es"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className={`es__icon ${isReactIcon ? 'es__icon--react' : ''}`}>
        {icon}
      </div>
      <h3 className="es__title">{title}</h3>
      {subtitle && <p className="es__subtitle">{subtitle}</p>}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="es__action">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button className="es__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}
